-- UTC bounds. Keep event times and PR state from the same AVA snapshot.
WITH week AS (
    SELECT
        TIMESTAMP '{{WEEK_START_UTC}}' AS starts_at,
        TIMESTAMP '{{WEEK_END_UTC}}' AS ends_at
),
new_issues AS (
    SELECT COUNT(*) AS total, LIST(STRUCT_PACK(
        number := number, title := title, state := state, comments := comments,
        createdAt := STRFTIME(created_at, '%Y-%m-%dT%H:%M:%SZ')
    ) ORDER BY number) AS records
    FROM issues, week
    WHERE created_at >= starts_at AND created_at < ends_at
),
new_prs AS (
    SELECT COUNT(*) AS total, LIST(STRUCT_PACK(
        number := number, title := title, createdAt := STRFTIME(created_at, '%Y-%m-%dT%H:%M:%SZ'),
        state := state, closedAt := STRFTIME(closed_at, '%Y-%m-%dT%H:%M:%SZ'),
        mergedAt := STRFTIME(merged_at, '%Y-%m-%dT%H:%M:%SZ')
    ) ORDER BY created_at, number) AS records
    FROM pull_requests, week
    WHERE created_at >= starts_at AND created_at < ends_at
),
merged_prs AS (
    SELECT COUNT(*) AS total,
        LIST(STRUCT_PACK(number := number, title := title, labels := labels,
            merged_at := STRFTIME(merged_at, '%Y-%m-%dT%H:%M:%SZ'))
            ORDER BY merged_at DESC, number DESC) AS records
    FROM pull_requests, week
    WHERE merged_at >= starts_at AND merged_at < ends_at
)
SELECT
    new_issues.total AS new_issues,
    new_prs.total AS new_prs,
    to_json(COALESCE(new_issues.records, []))::VARCHAR AS issue_records,
    to_json(COALESCE(new_prs.records, []))::VARCHAR AS pr_records,
    merged_prs.total AS merged_prs,
    to_json(COALESCE(merged_prs.records, []))::VARCHAR AS merged_records
FROM new_issues, new_prs, merged_prs;
