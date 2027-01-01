#!/usr/bin/env python3
"""
Fetch your own accepted LeetCode submissions into problems/<id>-<slug>/

Uses your own logged-in session cookies stored locally in .env or environment
variables. Never commit .env or share your cookies.

Usage:
  python3 scripts/fetch_solutions.py --difficulty Hard
  python3 scripts/fetch_solutions.py --problem 4
  python3 scripts/fetch_solutions.py --difficulty all --limit 20
"""

from __future__ import annotations

import argparse
import getpass
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOLVED_PATH = ROOT / "src" / "data" / "solved.json"
PROBLEMS_DIR = ROOT / "problems"
ENV_PATH = ROOT / ".env"
GRAPHQL_URL = "https://leetcode.com/graphql/"

LANG_EXT = {
    "cpp": "cpp",
    "c": "c",
    "java": "java",
    "python": "py",
    "python3": "py",
    "javascript": "js",
    "typescript": "ts",
    "csharp": "cs",
    "golang": "go",
    "go": "go",
    "rust": "rs",
    "kotlin": "kt",
    "swift": "swift",
    "ruby": "rb",
    "scala": "scala",
    "php": "php",
    "dart": "dart",
    "mysql": "sql",
    "mssql": "sql",
    "oraclesql": "sql",
    "postgresql": "sql",
}

USER_STATUS_QUERY = """
query globalData {
  userStatus {
    isSignedIn
    username
  }
}
"""

SOLVED_LIST_QUERY = """
query problemsetQuestionList($skip: Int!, $limit: Int!, $filters: QuestionListFilterInput) {
  problemsetQuestionList: questionList(
    categorySlug: ""
    limit: $limit
    skip: $skip
    filters: $filters
  ) {
    total: totalNum
    questions: data {
      id: questionFrontendId
      title
      slug: titleSlug
      difficulty
    }
  }
}
"""

RECENT_AC_QUERY = """
query recentAcSubmissions($username: String!, $limit: Int!) {
  recentAcSubmissionList(username: $username, limit: $limit) {
    id
    title
    titleSlug
    timestamp
  }
}
"""

SUBMISSION_LIST_QUERY = """
query submissionList($questionSlug: String!, $offset: Int!, $limit: Int!, $status: Int) {
  questionSubmissionList(
    questionSlug: $questionSlug
    offset: $offset
    limit: $limit
    status: $status
  ) {
    submissions {
      id
      statusDisplay
      lang
      langName
      timestamp
      runtime
      memory
    }
  }
}
"""

SUBMISSION_DETAILS_QUERY = """
query submissionDetails($submissionId: Int!) {
  submissionDetails(submissionId: $submissionId) {
    code
    runtimeDisplay
    memoryDisplay
    timestamp
    lang {
      name
      verboseName
    }
    question {
      questionFrontendId
      title
      titleSlug
      difficulty
    }
  }
}
"""


def load_dotenv(path: Path) -> None:
    if not path.exists():
        return
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def save_dotenv_keys(path: Path, updates: dict[str, str]) -> None:
    lines: list[str] = []
    seen: set[str] = set()
    if path.exists():
        for raw in path.read_text(encoding="utf-8").splitlines():
            stripped = raw.strip()
            if stripped and not stripped.startswith("#") and "=" in stripped:
                key = stripped.split("=", 1)[0].strip()
                if key in updates:
                    lines.append(f"{key}={updates[key]}")
                    seen.add(key)
                    continue
            lines.append(raw)
    for key, value in updates.items():
        if key not in seen:
            lines.append(f"{key}={value}")
    path.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")
    os.chmod(path, 0o600)


def prompt_for_cookies() -> tuple[str, str]:
    print("LeetCode cookies not found in .env.")
    print("Open leetcode.com -> DevTools (F12) -> Application -> Cookies -> https://leetcode.com")
    session = getpass.getpass("Paste LEETCODE_SESSION (hidden): ").strip()
    csrf_token = getpass.getpass("Paste csrftoken (hidden): ").strip()
    if not session or not csrf_token:
        return "", ""
    save_dotenv_keys(
        ENV_PATH,
        {"LEETCODE_SESSION": session, "LEETCODE_CSRF_TOKEN": csrf_token},
    )
    print(f"Saved credentials to {ENV_PATH.name} (mode 600, gitignored).\n")
    return session, csrf_token


def build_manifest() -> Path:
    renders_dir = ROOT / "renders"
    entries: list[dict] = []
    if PROBLEMS_DIR.exists():
        for meta_path in sorted(PROBLEMS_DIR.glob("*/metadata.json")):
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            folder = meta_path.parent
            render = renders_dir / f"{folder.name}.mp4"
            meta["folder"] = str(folder.relative_to(ROOT))
            meta["has_storyboard"] = (folder / "storyboard.md").exists()
            meta["has_scene"] = (folder / "scene" / "index.html").exists()
            meta["has_render"] = render.exists()
            if render.exists():
                meta["render_file"] = str(render.relative_to(ROOT))
            else:
                meta.pop("render_file", None)
            entries.append(meta)
    entries.sort(key=lambda item: int(item["id"]))
    manifest_path = PROBLEMS_DIR / "manifest.json"
    PROBLEMS_DIR.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(json.dumps(entries, indent=2) + "\n", encoding="utf-8")
    return manifest_path


def sync_solved_list(session: str, csrf_token: str, delay: float) -> tuple[list[dict], list[dict]]:
    """Fetch all AC problems from LeetCode and merge any new ones into solved.json."""
    status_data = graphql_request(
        USER_STATUS_QUERY,
        {},
        session,
        csrf_token,
        "https://leetcode.com/problemset/",
    )
    user_status = status_data.get("userStatus") or {}
    if not user_status.get("isSignedIn"):
        raise RuntimeError(
            "Your LeetCode session in .env appears expired or signed out. "
            "Refresh LEETCODE_SESSION and LEETCODE_CSRF_TOKEN in /home/john/dsa-prep/.env."
        )
    username = user_status.get("username") or ""
    print(f"Signed in as: {username}")

    remote_solved: list[dict] = []
    skip = 0
    limit = 100
    total = None
    while True:
        data = graphql_request(
            SOLVED_LIST_QUERY,
            {"skip": skip, "limit": limit, "filters": {"status": "AC"}},
            session,
            csrf_token,
            "https://leetcode.com/problemset/",
        )
        block = data.get("problemsetQuestionList") or {}
        if total is None:
            total = int(block.get("total") or 0)
        batch = block.get("questions") or []
        if not batch:
            break
        for q in batch:
            remote_solved.append(
                {
                    "id": int(q["id"]),
                    "title": q["title"].strip(),
                    "slug": q["slug"],
                    "difficulty": q["difficulty"],
                }
            )
        skip += len(batch)
        if len(remote_solved) >= total or len(batch) < limit:
            break
        time.sleep(delay)

    print(f"LeetCode AC problems found: {len(remote_solved)} (reported total={total})")

    # Also check recent AC submissions (catches newly added/contest questions that may lag in problemset filter)
    recent_slugs: list[dict] = []
    if username:
        try:
            recent_data = graphql_request(
                RECENT_AC_QUERY,
                {"username": username, "limit": 20},
                session,
                csrf_token,
                f"https://leetcode.com/u/{username}/",
            )
            recent_slugs = recent_data.get("recentAcSubmissionList") or []
        except RuntimeError:
            recent_slugs = []

    existing = json.loads(SOLVED_PATH.read_text(encoding="utf-8")) if SOLVED_PATH.exists() else []
    existing_ids = {int(p["id"]) for p in existing}
    existing_slugs = {p["slug"] for p in existing}

    new_problems: list[dict] = []
    seen_new_slugs: set[str] = set()
    for p in remote_solved:
        if p["id"] not in existing_ids and p["slug"] not in existing_slugs:
            new_problems.append(p)
            seen_new_slugs.add(p["slug"])

    # Resolve any recent AC submission not yet in solved.json or remote_solved
    for r in recent_slugs:
        slug = r.get("titleSlug")
        sub_id = r.get("id")
        if not slug or slug in existing_slugs or slug in seen_new_slugs:
            continue
        time.sleep(delay)
        detail_data = graphql_request(
            SUBMISSION_DETAILS_QUERY,
            {"submissionId": int(sub_id)},
            session,
            csrf_token,
            f"https://leetcode.com/problems/{slug}/submissions/",
        )
        details = detail_data.get("submissionDetails") or {}
        q = details.get("question") or {}
        if not q.get("questionFrontendId"):
            continue
        qid = int(q["questionFrontendId"])
        if qid in existing_ids:
            continue
        new_problems.append(
            {
                "id": qid,
                "title": (q.get("title") or r.get("title") or slug).strip(),
                "slug": slug,
                "difficulty": q.get("difficulty") or "Easy",
            }
        )
        seen_new_slugs.add(slug)

    if new_problems:
        # Sort newly added descending by recent order (or id desc for stability) and prepend
        updated = new_problems + existing
        SOLVED_PATH.write_text(json.dumps(updated, indent=2) + "\n", encoding="utf-8")
        print(f"Added {len(new_problems)} new problem(s) to {SOLVED_PATH.relative_to(ROOT)}")
        return updated, new_problems

    print("No new problems found beyond src/data/solved.json.")
    return existing, []


def graphql_request(
    query: str,
    variables: dict,
    session: str,
    csrf_token: str,
    referer: str,
) -> dict:
    payload = json.dumps({"query": query, "variables": variables}).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "Referer": referer,
        "Origin": "https://leetcode.com",
        "Cookie": f"LEETCODE_SESSION={session}; csrftoken={csrf_token}",
        "x-csrftoken": csrf_token,
        "User-Agent": "Mozilla/5.0",
    }
    req = urllib.request.Request(GRAPHQL_URL, data=payload, headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            content_type = resp.headers.get("Content-Type", "")
            body = resp.read().decode("utf-8", errors="replace")
            if "application/json" not in content_type:
                raise RuntimeError(
                    f"Unexpected non-JSON response (HTTP {resp.status}). "
                    "LeetCode may require re-login or blocked the request."
                )
            data = json.loads(body)
    except urllib.error.HTTPError as exc:
        if exc.code in (401, 403, 429):
            raise RuntimeError(
                f"HTTP {exc.code} from LeetCode. Stop and check your session cookies "
                "or wait before retrying (do not hammer the endpoint)."
            ) from exc
        raise RuntimeError(f"HTTP {exc.code}: {exc.reason}") from exc

    if data.get("errors"):
        messages = "; ".join(e.get("message", "unknown error") for e in data["errors"])
        raise RuntimeError(f"GraphQL error: {messages}")
    return data.get("data") or {}


def folder_for(problem: dict) -> Path:
    return PROBLEMS_DIR / f"{int(problem['id']):04d}-{problem['slug']}"


def has_saved_solution(folder: Path) -> bool:
    return folder.exists() and any(folder.glob("solution.*"))


def fetch_problem(problem: dict, session: str, csrf_token: str, delay: float) -> str:
    slug = problem["slug"]
    referer = f"https://leetcode.com/problems/{slug}/submissions/"

    list_data = graphql_request(
        SUBMISSION_LIST_QUERY,
        {"questionSlug": slug, "offset": 0, "limit": 20, "status": 10},
        session,
        csrf_token,
        referer,
    )
    qlist = list_data.get("questionSubmissionList") or {}
    submissions = qlist.get("submissions") or []
    accepted = [s for s in submissions if s.get("statusDisplay") == "Accepted"]
    if not accepted:
        return "no_accepted_found"

    latest = accepted[0]
    submission_id = int(latest["id"])
    time.sleep(delay)

    detail_data = graphql_request(
        SUBMISSION_DETAILS_QUERY,
        {"submissionId": submission_id},
        session,
        csrf_token,
        referer,
    )
    details = detail_data.get("submissionDetails")
    if not details or not details.get("code"):
        return "empty_code"

    lang_info = details.get("lang") or {}
    lang_name = (lang_info.get("name") or latest.get("lang") or "txt").lower()
    ext = LANG_EXT.get(lang_name, lang_name)

    out_dir = folder_for(problem)
    out_dir.mkdir(parents=True, exist_ok=True)

    solution_path = out_dir / f"solution.{ext}"
    solution_path.write_text(details["code"].rstrip() + "\n", encoding="utf-8")

    meta = {
        "id": int(problem["id"]),
        "title": problem["title"].strip(),
        "slug": slug,
        "difficulty": problem["difficulty"],
        "submission_id": submission_id,
        "lang": lang_name,
        "lang_verbose": lang_info.get("verboseName") or latest.get("langName"),
        "runtime": details.get("runtimeDisplay") or latest.get("runtime"),
        "memory": details.get("memoryDisplay") or latest.get("memory"),
        "timestamp": details.get("timestamp") or latest.get("timestamp"),
        "solution_file": solution_path.name,
        "leetcode_url": f"https://leetcode.com/problems/{slug}/",
    }
    (out_dir / "metadata.json").write_text(
        json.dumps(meta, indent=2) + "\n",
        encoding="utf-8",
    )
    return f"saved:{solution_path.relative_to(ROOT)}"


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch your accepted LeetCode submissions.")
    parser.add_argument(
        "--difficulty",
        choices=["Easy", "Medium", "Hard", "all"],
        default="Hard",
        help="Filter problems by difficulty (default: Hard).",
    )
    parser.add_argument("--problem", type=int, help="Fetch a single problem by LeetCode ID.")
    parser.add_argument("--limit", type=int, default=0, help="Max problems to fetch (0 = all).")
    parser.add_argument("--delay", type=float, default=1.5, help="Seconds to wait between requests.")
    parser.add_argument("--force", action="store_true", help="Overwrite existing solution files.")
    parser.add_argument(
        "--sync-new",
        action="store_true",
        help="Query LeetCode for newly accepted problems, update solved.json, and fetch their solutions.",
    )
    parser.add_argument(
        "--refresh-cookies",
        action="store_true",
        help="Prompt to update LEETCODE_SESSION and LEETCODE_CSRF_TOKEN in .env before running.",
    )
    args = parser.parse_args()

    load_dotenv(ENV_PATH)
    session = os.environ.get("LEETCODE_SESSION", "").strip()
    csrf_token = os.environ.get("LEETCODE_CSRF_TOKEN", "").strip()
    if (args.refresh_cookies or not session or not csrf_token) and sys.stdin.isatty():
        session, csrf_token = prompt_for_cookies()
    if not session or not csrf_token:
        print(
            "Missing LEETCODE_SESSION or LEETCODE_CSRF_TOKEN.\n"
            "Run this script interactively or add both to /home/john/dsa-prep/.env (gitignored):\n"
            "  LEETCODE_SESSION=...\n"
            "  LEETCODE_CSRF_TOKEN=...",
            file=sys.stderr,
        )
        return 1

    if not SOLVED_PATH.exists() and not args.sync_new:
        print(f"Could not find {SOLVED_PATH}", file=sys.stderr)
        return 1

    if args.sync_new:
        try:
            problems, newly_added = sync_solved_list(session, csrf_token, args.delay)
        except RuntimeError as exc:
            print(f"STOPPED: {exc}", file=sys.stderr)
            return 2
        targets = newly_added
        if not targets:
            manifest_path = build_manifest()
            print(f"Updated manifest: {manifest_path.relative_to(ROOT)}")
            return 0
    else:
        problems = json.loads(SOLVED_PATH.read_text(encoding="utf-8"))
        if args.problem is not None:
            targets = [p for p in problems if int(p["id"]) == args.problem]
        elif args.difficulty == "all":
            targets = problems
        else:
            targets = [p for p in problems if p.get("difficulty") == args.difficulty]

    targets.sort(key=lambda p: int(p["id"]))
    if args.limit > 0:
        targets = targets[: args.limit]

    if not targets:
        print("No matching problems found in solved.json.")
        return 0

    print(f"Fetching {len(targets)} problem(s) into {PROBLEMS_DIR.relative_to(ROOT)}/ ...")
    saved = skipped = missing = 0

    for idx, problem in enumerate(targets, 1):
        label = f"[{idx}/{len(targets)}] LC {problem['id']} {problem['title'].strip()}"
        if not args.force and has_saved_solution(folder_for(problem)):
            print(f"{label} -> skipped (already saved)")
            skipped += 1
            continue

        try:
            status = fetch_problem(problem, session, csrf_token, args.delay)
        except RuntimeError as exc:
            print(f"{label} -> STOPPED: {exc}", file=sys.stderr)
            return 2

        if status.startswith("saved:"):
            print(f"{label} -> {status}")
            saved += 1
        else:
            print(f"{label} -> {status}")
            missing += 1

        if idx < len(targets):
            time.sleep(args.delay)

    manifest_path = build_manifest()
    print(f"\nDone. saved={saved}, skipped={skipped}, missing={missing}")
    print(f"Updated manifest: {manifest_path.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
