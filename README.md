Props (Properties):
Props are read-only inputs passed from a parent component to a child component. They allow components to be dynamic and reusable by providing data or configuration from the outside. Props are immutable within the child component, meaning the child cannot change them directly.

State:
State is a set of internal, mutable data managed within a component. State allows a component to remember values over time and update the UI when data changes. Updating state triggers a re-render of the component.

Data Flow:

Props: flow from parent to child.

State: managed inside the component and can be passed down as props.
This separation allows predictable, unidirectional data flow and makes UI logic easier to manage.

// =========

CSS specificity:

Inline style > ID > Class/attribute/pseudo-class > Element/pseudo-element

/* inline style example */ <div style="color:red;"></div>
/* ID selector */ #header { color: blue; }
/* Class selector */ .product { color: green; }
/* Element selector */ p { color: black; }