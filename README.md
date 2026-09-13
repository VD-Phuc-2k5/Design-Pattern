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

### FACTORY

- The factory method design pattern is creational design pattern that defines an interface for creating an object, but allows subclasses to alter the type of objects that will be created.

### BUILDER DESIGN

- The builder design pattern lets you construct an object step by step, often using a chain of methods. It's especially useful when the object has a lot of optional parts or complex setup.

### PROTOTYPE

- The prototype pattern is a creational design pattern that lets you clone existing objects, rather than creating new ones from scratch.

## STRUCTURAL DESIGN PATTERN

### ADAPTER

- It lets you plug one thing into another that wouldn't normally fit - without modifying their actual code.

### BRIDGE

- The bridge design pattern speparates an abstraction (the high-level logic) from its implementation (the low-level logic). It's like creating a bridge between two hierachies: one for abstractions, and another for implementations, so changes in one don't affect the other.

### COMPOSITE

- The composite pattern let lets you treat individual objects and compositions of objects uniformly. You can model tree-like structures where leaf nodes and composite nodes share the same interface.

### Decorator

- The decorator design pattern is a structural pattern that lets you dynamically add behavior or responsibilites to objects without modifying their original code. It's like wrapping a gift box with layers of decorative paper - each layer adds something new, but the box inside remains unchanged.

### Facade

- The facade design pattern is all about providing a simplified interface to a complex subsystem. It's like giving users clean, easy-to-use remote control for a machine that has tons of internal wiring and components - they don't need to know how it all works, just which buttons to press.

- Usecase: when you want to simplify interactions with a complex system or group of classes.

### Flyweight

- The Flyweight pattern is used when you have lots of similar object, and you want to save memory by reusing the parts that are common to all all of them.

### Proxy

- A proxy is like a smart middleman. It controls access to another object, which might be expensive to create, sensitive, or remote.

- Instead of talking to the actual object direcly, you talk to the proxy - and the proxy decides when and how to reach the real thing.

## BEHAVIORAL DESIGN PATTERN

### Chain of responsibility

- The chain of responsibility pattern lets you pass a request along series of handlers, where each one decides either to process
  the request or pass it to the next in line.

### Command

- It decouples the sender of a request from the receiver by encapsulating the request as an object.

### Iterator

- The Iterator design pattern is all about providing a way to access the elements of a collection sequentially without exposing its underlying representation.

### Observer

- The observer pattern defines a one-to-many relationship between objects. When one object (the subject) changes state, all its dependents (the observers) are notified and updated automatically.

### Mediator

- The mediator pattern centralizes communication between objects, so they don't talk to each other directly. Instead, they interact through a mediator, which coordinates and routes messages.

### State

- The state pattern allows an object to change its behavior when its internal state changes - as if the object changed its class. Instead of using conditionals, you delegate behavior to state-specific classes.

### Strategy

- The strategy pattern defines a family of algorithms (or behaviors), encapsulates each one, and makes them interchangeable. It lets the algorithm vary independently from the clients that use it.

### Template Method

- The template method pattern is a behavior design pattern that defines the skeleton of an algorithm in a base class method, deferring some steps to subclasses. It allows subclasses to redefine specific steps of the algorithm without changing its overall structure.
