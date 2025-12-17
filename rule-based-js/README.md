# Indoor Plant Recommendation System (JavaScript)

This project is a simple indoor plant recommendation system built entirely using
HTML, CSS, and JavaScript.

The aim of this project is to explore how decision-making problems can be solved
using basic programming logic before introducing more advanced techniques.


## Why JavaScript?

JavaScript was chosen because it allows quick development of interactive,
client-side applications without requiring a backend or complex setup.

Using JavaScript helped me focus on:
- understanding the problem clearly
- designing decision logic
- building a responsive user interface
- delivering immediate results in the browser

For small-scale applications, JavaScript-based logic is often the first and most
practical solution.

## What This Project Does

The system recommends a suitable indoor plant based on:
- temperature
- humidity
- light conditions

The user provides these inputs through a simple interface, and JavaScript applies
predefined decision rules to generate:
- a plant recommendation
- a short explanation for the choice

All processing happens on the client side.

## How the Recommendation Works

The recommendation is based on conditional logic (`if-else` statements).

Each rule represents a specific environmental scenario and its corresponding
plant choice.

This approach makes the system:
- easy to understand
- easy to modify
- suitable for demonstration purposes

## Limitations of This Approach

While the system works correctly for limited cases, it has several practical
limitations:

- All rules must be written manually
- Adding more plants significantly increases code complexity
- The system does not learn from new data
- Recommendations are based on assumptions rather than patterns
- There is no way to measure accuracy or performance

As the number of conditions grows, maintaining such logic becomes difficult.

## Learning Outcome

This project helped me understand the strengths and limitations of rule-based
systems.

It demonstrates how simple logic can solve basic problems, but also highlights
why more adaptive approaches are required when systems become complex or
data-driven.
