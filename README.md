# Frequently Asked Questions (QnA)

## What is JSX, and why is it used?
* `JSX` stands for JavaScript XML, it's allow to write HTML in React. JSX make it easier to write and add HTML in React.

## What is the difference between State and Props?
* The main difference between props and stte is that the props are w way to pass the data or properties from one component to other components while the state is the real-time data available to use within only that component.

## What is the useState hook, and how does it work?
* The useState hook is a function that allows you to add state to a functional component
    => Initialize State: When you call useState(initialValue), it creates a state variable and an updater function.
    => State is Preserved Across Renders
    => State Updates with the Updater Function
 
## How can you share state between components in React?
 * lifting up state 
 * by using react Context api

 ## How is event handling done in React?
 * In React, events are handled similarly to how they are handled in regular HTML. However, in React, event handling is done using JSX syntax, and React provies its own synthetic event system, which is compatible with most browser events.