# Home Services Platform - Microservices Architecture

## Phase 2: Microservices

This directory contains all microservices for the Home Services Platform.

### Services

1. **config-server** (Port: 8888)
   - Centralized configuration management
   - Native profile enabled

2. **eureka-server** (Port: 8761)
   - Service discovery and registration
   - Dashboard: http://localhost:8761

3. **api-gateway** (Port: 8080)
   - API Gateway with routing
   - Routes requests to microservices

4. **user-service** (Port: 8081)
   - User management
   - Endpoints: /api/users

5. **professional-service** (Port: 8082)
   - Professional management
   - Endpoints: /api/professionals

6. **issue-service** (Port: 8083)
   - Issue management
   - Endpoints: /api/issues

### Running the Services

Start services in this order:

1. Config Server: `cd config-server && mvn spring-boot:run`
2. Eureka Server: `cd eureka-server && mvn spring-boot:run`
3. API Gateway: `cd api-gateway && mvn spring-boot:run`
4. User Service: `cd user-service && mvn spring-boot:run`
5. Professional Service: `cd professional-service && mvn spring-boot:run`
6. Issue Service: `cd issue-service && mvn spring-boot:run`

### Access Points

- Eureka Dashboard: http://localhost:8761
- API Gateway: http://localhost:8080
- User Service (direct): http://localhost:8081
- Professional Service (direct): http://localhost:8082
- Issue Service (direct): http://localhost:8083
