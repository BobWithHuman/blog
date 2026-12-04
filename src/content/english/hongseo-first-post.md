Hi, I’m [pxxguin](https://github.com/pxxguin), a developer on WithHuman.

In this post, I’d like to talk about the questions I faced while designing the WithHuman engine and why I chose a microservices architecture.

## Thinking through the architecture

While designing the WithHuman engine, I considered a monolithic architecture, service-oriented architecture (SOA), and microservices.

I didn’t set out to use microservices. I arrived at that choice while thinking through what each part of WithHuman should be responsible for and how those parts should relate to one another.

WithHuman has three independent services. Collector gathers hooks from AI agents. Generator uses the collected data to produce the information needed to make a decision. Decision evaluates the agent’s actions.

These functions all make up a single system called WithHuman. My question was whether they also had to belong to a single application.

That question was the starting point for my design.

## Why I didn’t choose a monolith

A monolithic architecture works well for many services.

Had we built WithHuman as a monolith, we would have had less to worry about when it came to network communication between services and handling failures in a distributed environment. Early in development, this could even have been more efficient to build and operate.

What concerned me was that each function would be tied to the same WithHuman application.

A monolith can still use modules to separate responsibilities and reduce coupling. The independence I wanted, though, extended beyond the code.

I wanted each function to be developed and deployed independently and to scale on its own when needed.

Having to redeploy or scale other functions whenever one function changed or needed more capacity would have taken us away from that design.

## Why I didn’t choose service-oriented architecture

Microservices and SOA have a lot in common. The first question I asked when considering SOA was whether WithHuman had business logic that several services would need to use in common.

I understand SOA as an architecture that organizes business functions into services, then reuses and connects those services to meet business requirements.

Looking at WithHuman’s functions, I saw little need for several services to share business functions or for us to integrate multiple existing systems.

I thought it was more important to give each service a clear responsibility and room to evolve independently.

SOA and microservices can overlap. SOA can provide service independence, and microservices can be reused.

For WithHuman, though, independent development, deployment, and scaling mattered more than reusing and integrating business services. That’s why I didn’t choose SOA.

## Providing a service in its own right

This is the most fundamental reason I chose microservices for WithHuman.

Take Collector. It gathers every hook emitted by an AI agent. Within WithHuman we use the data to evaluate the agent’s actions.

But does evaluating those actions have to be the only use for the data Collector gathers?

We could also use it to monitor agent activity, analyze usage patterns, or build an auditing system.

That made me think Collector could go beyond being a module that supports WithHuman’s decision-making.

Collector can be part of the WithHuman engine and also exist independently as a service for collecting AI agent hooks.

I designed Generator and Decision from the same perspective.

I wanted each service to have a role and value of its own, even outside the system it was built to be part of.

Seen this way, microservices give each function boundaries that let it operate as a service in its own right.

## Different services have different scaling needs

The services also have different processing characteristics, which was another reason I chose microservices.

As more agents use WithHuman, Collector is the first service to receive the extra traffic. Every hook from every agent goes through it.

Generator and Decision have different responsibilities, and their compute requirements and load profiles can differ from Collector’s.

Scaling the whole engine to get more throughput out of Collector seemed inefficient.

I wanted to be able to scale out Collector when it took most of the load and scale Generator or Decision when either became a bottleneck.

Independent scaling still leaves other performance issues to address. We also have to think about communication between services and bottlenecks in shared resources like the database.

Giving each service its own unit of scaling gives us room to configure the infrastructure around what each service needs.

## Closing thoughts

Choosing microservices meant taking on the challenges of a distributed system. Network communication, cascading failures, data consistency, and deployment and operational complexity would have been easier to manage in a monolith.

So I don’t think microservices are inherently superior to other architectures.

I chose them for WithHuman because a design in which each service had an independent responsibility and value was a better fit for what I wanted to build, even with the extra complexity.

As WithHuman evolves, we may reach a point where this architecture no longer fits. When that happens, we’ll revisit the design based on the requirements and environment we have then.

I wanted this post to record the questions and decisions that shaped the WithHuman we have today.

Thanks for reading.
