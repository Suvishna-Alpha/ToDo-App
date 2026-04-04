# Contract: localStorage Schema (updated)

**Storage key**: `"todo-app:tasks"` (unchanged)

## Updated Task object schema

```
{
  id:        string   — UUID v4 (unchanged)
  name:      string   — trimmed, non-empty (unchanged)
  completed: boolean  — false = incomplete, true = complete (unchanged)
  createdAt: string   — ISO 8601 datetime (unchanged)
  dueDate:   string | null  — NEW: "YYYY-MM-DD" or null
  priority:  "High" | "Medium" | "Low" | null  — NEW: one of three values or null
}
```

## Backward compatibility

Tasks written by feature 001 that lack `dueDate` and `priority` are read back as objects
without those properties. All rendering and logic code must treat `undefined` and `null`
identically as "unset" for these two fields.

No migration or data transformation is required on load.
