# Design Pattern

A TypeScript learning project that explores Object-Oriented Programming concepts, SOLID design principles, and the classic Gang of Four design patterns through practical, runnable examples.

## Table of Contents

- [OOP Concepts](#oop-concepts)
- [SOLID Design Principles](#solid-design-principle)
- [Creational Design Patterns](#creational-design-pattern)
- [Structural Design Patterns](#structural-design-pattern)
- [Behavioral Design Patterns](#behavioral-design-pattern)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)

## OOP Concepts

### Abstraction

- Hides complex implementation details and exposes only the essential features of an object.
- In practice, it is often expressed through interfaces or abstract classes that define *what* an object can do without specifying *how*.

### Encapsulation

- Bundles data (properties) and the methods that operate on that data inside a single unit, and restricts direct access to the internal state.
- The object's fields are kept private and can only be changed through controlled getter/setter methods, protecting the data from unintended misuse.

### Inheritance

- Allows a class to reuse the fields and methods of another class, building parent-child ("is-a") relationships.
- A child class inherits common behavior from a parent and can add or override its own.

### Polymorphism

- Lets objects of different classes be treated as objects of a common superclass or interface, while each still behaves in its own way.
- The same method call can produce different behavior depending on the actual object type at runtime.

## SOLID DESIGN PRINCIPLE

- S stands for "Single Responsibility Principle": A class should have only one reason to change.

- O stands for "Open/Closed Principle": Software entities (classes, methods, functions) should be open for extension but closed for modification.

- L stands for "Liskov Substitution Principle": if you replace a parent class with a child class, everything should still work.

- I stands for "Interface Segregation Principle": Clients should not be forced to depend on interfaces do not use.

- D stands for "Dependency Inversion Principle": High-level modules should not depend on low-level modules. Both should depend on abstractions.

## CREATIONAL DESIGN PATTERN

### SINGLETON

- The singleton design pattern is a way to make sure that a class has only one object ever created from it, and that object can be accessed from anywhere in your code.

- This pattern is often used for things like database connections, logging or configuration settings, where having more than one instance could cause problems or waste resources.

- Implementation: [`src/creational_design_pattern/singleton`](src/creational_design_pattern/singleton)

### FACTORY

- The factory method design pattern is creational design pattern that defines an interface for creating an object, but allows subclasses to alter the type of objects that will be created.

- Implementation: [`src/creational_design_pattern/factory`](src/creational_design_pattern/factory)

### BUILDER DESIGN

- The builder design pattern lets you construct an object step by step, often using a chain of methods. It's especially useful when the object has a lot of optional parts or complex setup.

- Implementation: [`src/creational_design_pattern/builder_design`](src/creational_design_pattern/builder_design)

### PROTOTYPE

- The prototype pattern is a creational design pattern that lets you clone existing objects, rather than creating new ones from scratch.

- Implementation: [`src/creational_design_pattern/prototype`](src/creational_design_pattern/prototype)

## STRUCTURAL DESIGN PATTERN

### ADAPTER

- It lets you plug one thing into another that wouldn't normally fit - without modifying their actual code.

- Implementation: [`src/structural_design_pattern/adapter`](src/structural_design_pattern/adapter)

### BRIDGE

- The bridge design pattern separates an abstraction (the high-level logic) from its implementation (the low-level logic). It's like creating a bridge between two hierarchies: one for abstractions, and another for implementations, so changes in one don't affect the other.

- Implementation: [`src/structural_design_pattern/bridge`](src/structural_design_pattern/bridge)

### COMPOSITE

- The composite pattern lets you treat individual objects and compositions of objects uniformly. You can model tree-like structures where leaf nodes and composite nodes share the same interface.

- Implementation: [`src/structural_design_pattern/composite`](src/structural_design_pattern/composite)

### Decorator

- The decorator design pattern is a structural pattern that lets you dynamically add behavior or responsibilities to objects without modifying their original code. It's like wrapping a gift box with layers of decorative paper - each layer adds something new, but the box inside remains unchanged.

- Implementation: [`src/structural_design_pattern/decorator`](src/structural_design_pattern/decorator)

### Facade

- The facade design pattern is all about providing a simplified interface to a complex subsystem. It's like giving users clean, easy-to-use remote control for a machine that has tons of internal wiring and components - they don't need to know how it all works, just which buttons to press.

- Usecase: when you want to simplify interactions with a complex system or group of classes.

- Implementation: [`src/structural_design_pattern/facade`](src/structural_design_pattern/facade)

### Flyweight

- The Flyweight pattern is used when you have lots of similar objects, and you want to save memory by reusing the parts that are common to all of them.

- Implementation: [`src/structural_design_pattern/flyweight`](src/structural_design_pattern/flyweight)

### Proxy

- A proxy is like a smart middleman. It controls access to another object, which might be expensive to create, sensitive, or remote.

- Instead of talking to the actual object directly, you talk to the proxy - and the proxy decides when and how to reach the real thing.

- Implementation: [`src/structural_design_pattern/proxy`](src/structural_design_pattern/proxy)

## BEHAVIORAL DESIGN PATTERN

### Chain of responsibility

- The chain of responsibility pattern lets you pass a request along a series of handlers, where each one decides either to process the request or pass it to the next in line.

- Implementation: [`src/behavioral_design_pattern/chain_of_responsibility`](src/behavioral_design_pattern/chain_of_responsibility)

### Command

- It decouples the sender of a request from the receiver by encapsulating the request as an object.

- Implementation: [`src/behavioral_design_pattern/command`](src/behavioral_design_pattern/command)

### Iterator

- The Iterator design pattern is all about providing a way to access the elements of a collection sequentially without exposing its underlying representation.

- Implementation: [`src/behavioral_design_pattern/iterator`](src/behavioral_design_pattern/iterator)

### Observer

- The observer pattern defines a one-to-many relationship between objects. When one object (the subject) changes state, all its dependents (the observers) are notified and updated automatically.

- Implementation: [`src/behavioral_design_pattern/observer`](src/behavioral_design_pattern/observer)

### Mediator

- The mediator pattern centralizes communication between objects, so they don't talk to each other directly. Instead, they interact through a mediator, which coordinates and routes messages.

- Implementation: [`src/behavioral_design_pattern/mediator`](src/behavioral_design_pattern/mediator)

### State

- The state pattern allows an object to change its behavior when its internal state changes - as if the object changed its class. Instead of using conditionals, you delegate behavior to state-specific classes.

- Implementation: [`src/behavioral_design_pattern/state`](src/behavioral_design_pattern/state)

### Strategy

- The strategy pattern defines a family of algorithms (or behaviors), encapsulates each one, and makes them interchangeable. It lets the algorithm vary independently from the clients that use it.

- Implementation: [`src/behavioral_design_pattern/strategy`](src/behavioral_design_pattern/strategy)

### Template Method

- The template method pattern is a behavioral design pattern that defines the skeleton of an algorithm in a base class method, deferring some steps to subclasses. It allows subclasses to redefine specific steps of the algorithm without changing its overall structure.

- Implementation: [`src/behavioral_design_pattern/template_method`](src/behavioral_design_pattern/template_method)

## Getting Started

Requirements: Node.js and Yarn.

```bash
# Install dependencies
yarn install

# Run the demo (currently demonstrates the State pattern)
yarn dev
```

## Project Structure

```
src/
├── oop/                          # OOP concepts
│   ├── abstraction.ts
│   ├── encapsulation.ts
│   ├── inheritance.ts
│   └── polymorphism.ts
├── creational_design_pattern/
│   ├── singleton/
│   ├── factory/
│   ├── builder_design/
│   └── prototype/
├── structural_design_pattern/
│   ├── adapter/
│   ├── bridge/
│   ├── composite/
│   ├── decorator/
│   ├── facade/
│   ├── flyweight/
│   └── proxy/
├── behavioral_design_pattern/
│   ├── chain_of_responsibility/
│   ├── command/
│   ├── iterator/
│   ├── observer/
│   ├── mediator/
│   ├── state/
│   ├── strategy/
│   └── template_method/
└── index.ts                      # Demo entry point
```