# EventSphere – College Event Management Platform

**JIT ACM 15 Days Dev Challenge 2026 · Web Development**

## Problem statement

Campus event announcements often arrive in separate group chats. Students need one place to compare schedules, find venues and decide which activities to attend. EventSphere brings the fictional Northstar College festival together in a single programme.

## Run locally

1. Open the EventSphere folder in VS Code.
2. Install the Live Server extension if needed.
3. Right-click `index.html` and select **Open with Live Server**.

The website uses HTML5, CSS3 and vanilla JavaScript. It needs no build step, database, API keys or backend.

## Explore the festival

The responsive homepage highlights Soundwave and lists nine events from 12–14 February 2027. Search event names, combine category and date filters, and select cards to see complete details. Use **All events** to return to the programme.

Try the registration form with a fictional student name, email, event and year of study. All fields are required. A valid submission displays an inline demo message. No information is sent or stored and no seat is reserved. All events, contacts and participant names are fictional.

## Code guide

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Navigation, featured event, event card template and footer |
| [event.html](event.html) | Details page and registration form |
| [js/events.js](js/events.js) | Nine event objects in schedule order |
| [js/main.js](js/main.js) | Card rendering, event lookup and demo validation |
| [css/style.css](css/style.css) | Shared styles, transitions and responsive layouts |
| [assets](assets/) | Original SVG festival artwork and posters |

Each event has a unique ID. The ID determines both the details link and the matching poster filename. The first event appears in the hero.

## MIT License

Copyright (c) 2026 EventSphere contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
