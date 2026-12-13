---
description: Universal documentation style rules for the entire project
---

# Documentation Style

- Data should be clearly documented, including types, formats, and any constraints.
- Use consistent formatting for documentation, such as Markdown or docstrings, throughout the project.
- Keep documentation up to date with code changes. Outdated documentation is worse than no documentation.
- Use examples to illustrate complex concepts or usage patterns.
- Document the purpose and behavior of functions, classes, and modules clearly.
- Keep documentation concise and focused on the most important information.
- Use consistent terminology and style throughout the documentation.
- Prefer active voice and clear, direct language.
- Use headings, lists, and other structural elements to organize documentation for readability.
- Avoid redundancy; don't repeat information that is obvious from context or code.
- Use cross-references to link related documentation sections instead of duplicating content.
- Review documentation regularly to ensure it remains accurate and relevant.
- Ensure that documentation is accessible and understandable to both new and experienced developers.
- Use diagrams or visual aids when they help clarify complex concepts.
- Use consistent citation and referencing for external sources or related work.
- Prefer inline documentation for complex logic, explaining the "why" behind the code, not just the "what".
- Use consistent formatting for code examples within documentation, ensuring they are easy to read and understand.
- Use consistent formatting for tables, lists, and other structural elements to improve readability.
- Use tables to present structured information clearly and consistently.

# Data Discrepancies

<!-- When finding issues with data or differences between our data and outside data show it in a table rather than in prose -->
- Use tables to highlight discrepancies between our data and external sources for clarity. All these tables should follow the same consistent formatting rules as other tables in the documentation. Additionally, add checkboxes to each row so I can manually verify each discrepancy.
- Exception: the generated `differences.<source>.md` reports use their `Decision` column (`accept` / `reject`) instead of a checkbox, because `data:apply` reads it.

# Known Issues

- Document known issues clearly, including their impact, workarounds, and any relevant context.
- Use tables to list known issues for better readability and consistency with other documentation.
- Keep the known issues section up to date as issues are resolved or new ones are discovered.
- All information about a known issue should be under the issue header, including its description, impact, workarounds, and any relevant context, followed by the table listing the issue details.