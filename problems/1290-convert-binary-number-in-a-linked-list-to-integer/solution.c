int getDecimalValue(struct ListNode* head) {
    int value = 0;

    while (head != NULL) {
        value = (value << 1) | head->val; // shift left + add bit
        head = head->next;
    }

    return value;
}
