# Severity Rubric

Use this rubric for Fluent app and protocol reviews.

## Critical

Direct loss of funds, consensus divergence, unauthorized upgrade/control, permanent state corruption, or reliable chain/application halt.

## High

Likely material loss, privilege escalation, broken cross-runtime invariant, exploitable verification/deployment mismatch, or unsafe protocol assumption with broad blast radius.

## Medium

Meaningful security degradation, denial of service in important flows, incorrect RPC/indexer conclusions that can mislead users or automation, or missing tests for important Fluent-specific assumptions.

## Low

Localized hardening issue, unclear runbook, weak diagnostics, minor verification/documentation gap, or issue requiring unlikely conditions and limited impact.

## Informational

Useful clarification, maintainability concern, missing comment, or non-security improvement.

## Required Finding Fields

```txt
Severity:
Affected area:
Scenario:
Impact:
Evidence:
Recommended fix:
Test or monitor:
Assumptions:
```

