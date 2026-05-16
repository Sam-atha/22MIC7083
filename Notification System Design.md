# Notification System Design

## Problem
We need to show the **Top 10 most important unread notifications** based on:
- Notification Type priority
- Recency of notification

---

## Priority Rules

### 1. Type Priority (Highest to Lowest)
- Placement → 3
- Result → 2
- Event → 1

Type is the strongest factor in ranking.

---

### 2. Recency
Newer notifications are considered more important when type priority is equal.

---

## Scoring Mechanism

Each notification is assigned a score:

Score = (Type Weight × Large Constant) + Timestamp

This ensures:
- Type dominates ranking
- Timestamp breaks ties

---

## Data Structure Used

### Min Heap (Top 10 Maintenance)
We use a Min Heap of fixed size 10.

### Why Heap?
- Efficient for continuous data
- Avoids sorting entire dataset repeatedly
- Maintains only Top 10 items

---

## Algorithm Flow

1. Fetch notifications from API
2. Compute priority score
3. Insert into heap
4. If heap size > 10 → remove lowest priority
5. Extract final Top 10 list

---

## Complexity
- Insertion: O(log 10)
- Overall: O(n log 10)

Very efficient for streaming notifications.

---

## Real-Time Handling

New notifications can arrive anytime.
Heap ensures we always maintain updated Top 10 without reprocessing everything.

---

## Summary
This system ensures students always see the most relevant notifications first based on importance and recency.