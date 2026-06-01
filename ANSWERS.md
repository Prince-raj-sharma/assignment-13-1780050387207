## 1.

Currently, orders are stored in an in-memory array inside the OrdersService. This works well for a small demo application, but it is not suitable for a production system where thousands of orders and multiple users may be accessing the application at the same time.

For a real-world QDC system, I would use a database such as PostgreSQL or MySQL and create a proper data access layer. This would make the data persistent, improve performance, and allow the application to scale. The service layer should focus on business logic, while the database layer should handle storing and retrieving data.

## 2.

The current API returns either an Order object or an error object. While this works for a small application, it makes the API response inconsistent because the client has to handle different response formats.

In a production application, I would use proper HTTP status codes and NestJS exceptions such as NotFoundException. This makes the API easier to use, more predictable, and follows standard REST API practices.

## 3.

As the frontend grows, placing API calls directly inside components can make the code difficult to maintain. Features such as filtering, pagination, and multiple API requests can quickly increase complexity.

I would move API-related logic into separate service files and use custom React hooks for data fetching. This keeps components clean, improves code reusability, and makes the application easier to test and maintain.

## 4.

The current Order and Garment models are very simple and do not cover many real business scenarios. In a real laundry management system, we may need additional fields such as payment status, delivery information, garment price, quantity, special washing instructions, and timestamps for status updates.

There are also edge cases such as damaged garments, cancelled orders, partially delivered orders, or lost items. The domain model should be extended to support these situations.

## 5.

AI-generated code can help developers work faster, but it should never be trusted without review. AI-generated code may contain bugs, security issues, inefficient logic, or misunderstand business requirements.

Before deploying such code to production, I would carefully review it, test different scenarios, write unit tests, and verify that it meets both technical and business requirements.

## 6.

For real-time updates, I would use WebSockets so that the server can immediately notify connected clients whenever a garment status changes.

Another possible solution is polling, where the frontend periodically requests updates from the server. Polling is easier to implement, but it generates more unnecessary network traffic. WebSockets provide a better user experience and are generally more suitable for real-time dashboards.