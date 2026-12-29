
Accessibility Baseline & Repository Architecture Audit

Project Overview

This project focuses on auditing the accessibility of a public service website and building a maintainable full-stack project foundation.

Website Selected

https://www.gov.uk/

Lighthouse Audit Results

- Performance: 78/100
- Accessibility: 100/100
- Best Practices: 100/100
- SEO: 100/100

Project Objectives

- Conduct accessibility testing.
- Document five verified findings.
- Perform keyboard navigation testing.
- Create a full-stack architecture.
- Maintain audit evidence and test cases.

Project Structure

- client/ – Frontend
- server/ – Backend
- docs/ – Audit reports and screenshots
- tests/ – Test cases

Project Status

In Progress

## Project Architecture

This project follows a monorepo architecture.

## Folder Structure

- client/ - Frontend user interface
- server/ - Backend server
- docs/ - Audit reports and evidence
- tests/ - Testing documentation

## Architecture Boundaries

- Client handles the user interface.
- Server handles backend requests.
- Docs stores audit findings.
- Tests verifies project functionality.

## First Vertical Feature Slice

Feature: Accessible Homepage

1. Display a clear page heading.
2. Provide an accessible main content area.
3. Connect the client with the server.
4. Verify navigation and accessibility.

## Local Setup

Requirements:
- Node.js
- Git

Start the server:
node server/index.js

Open in browser:
http://localhost:3000
