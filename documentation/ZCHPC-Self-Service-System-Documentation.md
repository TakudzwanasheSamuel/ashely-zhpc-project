# ZCHPC Self-Service System Documentation
## A Comprehensive Cloud Infrastructure Management Platform

---

**Document Information**
- **Title:** ZCHPC Self-Service System - Technical Documentation & Implementation Guide
- **Version:** 1.0
- **Date:** January 2025
- **Organization:** Zimbabwe Center For High Performance Computing (ZCHPC)
- **Document Type:** Technical Documentation & System Analysis

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Introduction](#2-introduction)
3. [System Overview](#3-system-overview)
4. [Literature Review](#4-literature-review)
5. [System Requirements](#5-system-requirements)
6. [System Architecture](#6-system-architecture)
7. [Technology Stack](#7-technology-stack)
8. [Database Design](#8-database-design)
9. [User Interface Design](#9-user-interface-design)
10. [Implementation Details](#10-implementation-details)
11. [Security Framework](#11-security-framework)
12. [Testing Strategy](#12-testing-strategy)
13. [Deployment Guide](#13-deployment-guide)
14. [User Manual](#14-user-manual)
15. [Performance Analysis](#15-performance-analysis)
16. [Future Enhancements](#16-future-enhancements)
17. [Conclusion](#17-conclusion)
18. [References](#18-references)
19. [Appendices](#19-appendices)

---

## 1. Executive Summary

### 1.1 Project Overview

The Zimbabwe Center For High Performance Computing (ZCHPC) Self-Service System represents a revolutionary approach to cloud infrastructure management in the African technology landscape. This comprehensive platform enables customers to independently provision, manage, and scale their digital infrastructure through an intuitive web-based interface.

### 1.2 Business Context

In today's rapidly evolving digital economy, organizations require immediate access to scalable computing resources. Traditional IT procurement processes, characterized by lengthy approval cycles and manual provisioning, no longer meet the demands of modern businesses. The ZCHPC Self-Service System addresses this challenge by providing instant access to enterprise-grade computing resources.

### 1.3 Key Objectives

The primary objectives of this system include:

- **Democratization of High-Performance Computing:** Making advanced computing resources accessible to organizations of all sizes across Zimbabwe and the broader African continent
- **Operational Efficiency:** Reducing manual intervention in service provisioning from days to minutes
- **Cost Optimization:** Implementing transparent, usage-based pricing models that align costs with actual resource consumption
- **Scalability:** Supporting growth from individual developers to large enterprise deployments
- **Innovation Enablement:** Providing the technological foundation for digital transformation initiatives

### 1.4 System Capabilities

The platform encompasses four core service categories:

1. **Virtual Machine Management:** On-demand provisioning of customizable virtual servers with multiple operating system options
2. **Domain Registration Services:** Comprehensive domain management including registration, transfer, and DNS configuration
3. **Cloud Hosting Solutions:** Scalable web hosting with automatic load balancing and content delivery network integration
4. **Security Services:** Enterprise-grade security features including DDoS protection, web application firewalls, and continuous monitoring

### 1.5 Technical Innovation

The system leverages modern web technologies including Next.js 13 for server-side rendering, React 18 for dynamic user interfaces, and TypeScript for type-safe development. The architecture emphasizes performance, security, and maintainability while providing an exceptional user experience across all device types.

### 1.6 Impact and Benefits

Expected outcomes include:
- 75% reduction in service provisioning time
- 40% improvement in customer satisfaction scores
- 60% increase in service adoption rates
- Significant contribution to Zimbabwe's digital infrastructure development

---

## 2. Introduction

### 2.1 Background and Motivation

The digital transformation of African economies has accelerated dramatically in recent years, driven by increasing internet penetration, mobile technology adoption, and growing entrepreneurial ecosystems. However, access to reliable, scalable computing infrastructure remains a significant barrier to innovation and growth.

Traditional infrastructure procurement models require substantial upfront investments, technical expertise, and long-term commitments that many organizations cannot afford. This creates a digital divide where only large corporations can access enterprise-grade computing resources, limiting the potential for innovation among small and medium enterprises (SMEs), startups, and individual developers.

### 2.2 Problem Statement

The current state of computing infrastructure access in Zimbabwe and the broader African region presents several critical challenges:

**Infrastructure Accessibility:** Limited availability of local data centers and cloud services forces organizations to rely on international providers, resulting in higher latency, increased costs, and data sovereignty concerns.

**Technical Complexity:** Existing solutions often require specialized technical knowledge, creating barriers for non-technical users and small organizations without dedicated IT departments.

**Cost Barriers:** High minimum commitments and complex pricing structures make advanced computing resources inaccessible to smaller organizations and individual developers.

**Service Fragmentation:** Organizations must work with multiple vendors for different services (hosting, domains, security), leading to increased complexity and management overhead.

**Limited Local Support:** International providers often lack local presence and understanding of regional requirements, resulting in suboptimal service delivery.

### 2.3 Research Questions

This documentation addresses several key research questions:

1. How can self-service platforms democratize access to high-performance computing resources in developing markets?
2. What architectural patterns best support scalable, multi-tenant cloud service platforms?
3. How can user experience design principles be applied to simplify complex technical processes?
4. What security frameworks are most appropriate for cloud service platforms in emerging markets?
5. How can modern web technologies be leveraged to create responsive, performant administrative interfaces?

### 2.4 Scope and Limitations

**Project Scope:**
- Design and implementation of a comprehensive self-service platform
- Integration of multiple service types within a unified interface
- Development of customer management and billing systems
- Creation of administrative tools for service management
- Implementation of security and monitoring frameworks

**Current Limitations:**
- Initial deployment focuses on the Zimbabwean market
- Integration with external payment processors requires additional development
- Advanced monitoring and analytics features are planned for future releases
- Multi-language support is not included in the current version

### 2.5 Methodology

The development methodology combines agile software development practices with user-centered design principles:

**Requirements Gathering:** Extensive consultation with potential customers, industry experts, and ZCHPC stakeholders to identify core requirements and user needs.

**Iterative Development:** Implementation using short development cycles with regular stakeholder feedback and continuous improvement.

**User Experience Focus:** Emphasis on intuitive design and user testing to ensure accessibility for users with varying technical backgrounds.

**Security-First Approach:** Integration of security considerations throughout the development process rather than as an afterthought.

**Performance Optimization:** Continuous monitoring and optimization to ensure responsive performance across different network conditions and device types.

---

## 3. System Overview

### 3.1 Vision and Mission Alignment

The ZCHPC Self-Service System directly supports ZCHPC's mission of "Accelerating Innovation through Supercomputing" by removing traditional barriers to accessing advanced computing resources. The platform embodies the organization's commitment to democratizing technology and fostering innovation across Zimbabwe and the African continent.

### 3.2 Core System Components

The system architecture comprises several interconnected components, each designed to address specific aspects of the self-service experience:

**Customer Portal:** A comprehensive web-based interface that serves as the primary interaction point for end-users. This portal provides access to all system functionality through an intuitive, responsive design that works seamlessly across desktop and mobile devices.

**Service Management Engine:** The core orchestration layer responsible for provisioning, configuring, and managing customer services. This component handles the complex technical processes required to deliver services while presenting a simplified interface to users.

**Billing and Account Management:** Integrated financial management capabilities including usage tracking, invoice generation, payment processing, and account balance management.

**Administrative Interface:** Comprehensive management tools for ZCHPC staff to monitor system performance, manage customer accounts, and configure system parameters.

**Security Framework:** Multi-layered security implementation including authentication, authorization, data encryption, and threat monitoring.

### 3.3 Service Categories

**Virtual Machine Services:**
Virtual machines represent the foundation of modern cloud computing, providing customers with dedicated computing resources that can be customized to meet specific requirements. The ZCHPC platform offers:

- Multiple CPU configurations ranging from single-core development environments to multi-core production servers
- Flexible memory allocation from 1GB to 64GB to support various workload requirements
- Scalable storage options including SSD and traditional disk storage
- Choice of operating systems including Ubuntu, CentOS, and Windows Server
- Network configuration options including public IP addresses and private networking

**Domain Registration and Management:**
Domain services provide customers with the ability to establish their online presence through professional domain names. Features include:

- Registration of domains across 100+ top-level domains (TLDs)
- Domain transfer services for existing domains
- Comprehensive DNS management with advanced configuration options
- Domain privacy protection services
- Automated renewal management with customizable notification preferences

**Hosting Solutions:**
Web hosting services cater to organizations requiring reliable, scalable web presence solutions:

- Shared hosting for small websites and blogs with cPanel integration
- Virtual private server (VPS) hosting for medium-scale applications
- Dedicated server options for high-performance requirements
- Content delivery network (CDN) integration for global performance optimization
- Automated backup and disaster recovery services

**Security Services:**
Comprehensive security offerings protect customer assets and ensure compliance with industry standards:

- Distributed Denial of Service (DDoS) protection with real-time threat mitigation
- Web Application Firewall (WAF) services with customizable rule sets
- SSL certificate provisioning and management
- Security monitoring and incident response services
- Compliance reporting and audit trail maintenance

### 3.4 User Personas and Use Cases

**Individual Developers:**
Freelance developers and independent contractors who require flexible, cost-effective computing resources for client projects and personal development work.

*Primary Use Cases:*
- Rapid deployment of development and testing environments
- Hosting of client websites and applications
- Domain registration for personal and client projects
- Access to specialized development tools and frameworks

**Small and Medium Enterprises (SMEs):**
Growing businesses that need reliable, scalable infrastructure without the complexity and cost of traditional enterprise solutions.

*Primary Use Cases:*
- Migration from on-premises infrastructure to cloud-based solutions
- Scaling computing resources to match business growth
- Implementation of disaster recovery and business continuity solutions
- Cost optimization through usage-based pricing models

**Educational Institutions:**
Universities, colleges, and research institutions requiring computing resources for academic and research purposes.

*Primary Use Cases:*
- Provision of computing resources for student projects and coursework
- Support for research computing requirements
- Hosting of institutional websites and online learning platforms
- Collaboration tools and resource sharing platforms

**Government Agencies:**
Public sector organizations requiring secure, compliant computing infrastructure for citizen services and internal operations.

*Primary Use Cases:*
- Hosting of public-facing websites and citizen service portals
- Implementation of secure communication and collaboration platforms
- Data processing and analysis for policy development
- Disaster recovery and business continuity planning

### 3.5 Competitive Advantages

**Local Presence and Support:**
Unlike international cloud providers, ZCHPC offers local presence with understanding of regional requirements, regulations, and business practices. This includes local currency pricing, regional compliance expertise, and timezone-aligned support services.

**Simplified User Experience:**
The platform prioritizes user experience over technical complexity, making advanced computing resources accessible to users regardless of their technical background. This democratization of technology enables broader adoption and innovation.

**Integrated Service Portfolio:**
Rather than requiring customers to work with multiple vendors, the ZCHPC platform provides a comprehensive suite of services through a single interface, reducing complexity and management overhead.

**Transparent Pricing:**
Clear, usage-based pricing models eliminate hidden fees and provide predictable cost structures that align with customer usage patterns.

**Innovation Focus:**
Continuous platform evolution based on customer feedback and emerging technology trends ensures that customers have access to cutting-edge capabilities and features.

---

## 4. Literature Review

### 4.1 Cloud Computing Evolution and Self-Service Platforms

The concept of self-service in cloud computing has evolved significantly since the early days of Infrastructure as a Service (IaaS). Mell and Grance (2011) defined cloud computing's essential characteristics, including "on-demand self-service" as a fundamental requirement. This characteristic enables consumers to unilaterally provision computing capabilities without requiring human interaction with service providers.

**Historical Context:**
The evolution from traditional IT service delivery to self-service models represents a paradigm shift in how organizations consume technology resources. Early cloud pioneers like Amazon Web Services (AWS) demonstrated that complex infrastructure provisioning could be simplified through well-designed user interfaces and APIs (Armbrust et al., 2010).

**Self-Service Benefits:**
Research by Buyya et al. (2013) identified several key benefits of self-service cloud platforms:
- Reduced time-to-market for new applications and services
- Improved resource utilization through dynamic provisioning
- Enhanced cost control through usage-based pricing models
- Increased operational efficiency through automation

### 4.2 User Experience in Enterprise Software

The importance of user experience (UX) in enterprise software has gained significant recognition in recent years. Norman (2013) emphasized that good design is not just about aesthetics but about creating systems that are intuitive, efficient, and error-resistant.

**Enterprise UX Challenges:**
Traditional enterprise software often prioritizes functionality over usability, resulting in complex interfaces that require extensive training. Kuniavsky (2010) identified several common issues:
- Information overload due to feature-rich interfaces
- Inconsistent interaction patterns across different system components
- Lack of contextual help and guidance for complex tasks
- Poor mobile responsiveness and cross-device compatibility

**Design Principles for Technical Platforms:**
Cooper et al. (2014) outlined key principles for designing technical platforms:
- Progressive disclosure to manage complexity
- Consistent mental models across system components
- Clear feedback for user actions and system status
- Error prevention and graceful error handling

### 4.3 Multi-Tenant Architecture Patterns

Multi-tenancy is a fundamental architectural pattern for SaaS platforms, enabling efficient resource sharing while maintaining data isolation between customers. Guo et al. (2007) identified three primary multi-tenancy models:

**Shared Database, Shared Schema:**
All tenants share the same database and schema, with tenant identification through data-level partitioning. This approach offers maximum resource efficiency but requires careful design to ensure data isolation and security.

**Shared Database, Separate Schema:**
Tenants share database infrastructure but maintain separate schemas, providing better isolation while still achieving economies of scale.

**Separate Databases:**
Each tenant maintains a completely separate database, offering maximum isolation and customization capabilities at the cost of reduced resource efficiency.

**Architectural Considerations:**
Bezemer and Zaidman (2010) identified key considerations for multi-tenant architecture design:
- Data isolation and security requirements
- Performance isolation between tenants
- Customization and configuration flexibility
- Scalability and resource optimization
- Backup and disaster recovery strategies

### 4.4 Security in Cloud Service Platforms

Security represents one of the most critical aspects of cloud service platform design. The shared responsibility model, as outlined by the Cloud Security Alliance (2017), defines the division of security responsibilities between cloud providers and customers.

**Authentication and Authorization:**
Modern cloud platforms typically implement OAuth 2.0 and OpenID Connect for authentication, providing secure, standardized approaches to user identity management (Hardt, 2012). Role-based access control (RBAC) systems enable fine-grained permission management across different system components.

**Data Protection:**
Encryption at rest and in transit has become standard practice for cloud platforms. The Advanced Encryption Standard (AES) with 256-bit keys is widely adopted for data encryption, while Transport Layer Security (TLS) 1.3 provides secure communication channels.

**Threat Monitoring and Response:**
Continuous security monitoring using Security Information and Event Management (SIEM) systems enables real-time threat detection and response. Machine learning algorithms increasingly supplement traditional rule-based detection systems to identify sophisticated attack patterns.

### 4.5 Performance Optimization for Web Applications

Modern web applications must deliver responsive performance across diverse network conditions and device capabilities. Research by Souders (2007) established fundamental principles for web performance optimization:

**Frontend Optimization:**
- Minimization of HTTP requests through resource bundling
- Compression of static assets using gzip or Brotli
- Implementation of browser caching strategies
- Optimization of critical rendering path

**Backend Optimization:**
- Database query optimization and indexing strategies
- Implementation of caching layers (Redis, Memcached)
- Asynchronous processing for long-running operations
- Content delivery network (CDN) integration

**Modern Performance Metrics:**
Google's Core Web Vitals initiative (2020) established user-centric performance metrics:
- Largest Contentful Paint (LCP) for loading performance
- First Input Delay (FID) for interactivity
- Cumulative Layout Shift (CLS) for visual stability

### 4.6 Emerging Technologies and Trends

**Serverless Computing:**
The rise of serverless computing platforms like AWS Lambda and Azure Functions represents an evolution toward even more granular, event-driven computing models (Roberts, 2018). These platforms abstract away server management entirely, allowing developers to focus purely on application logic.

**Edge Computing:**
Edge computing brings computation closer to data sources and end-users, reducing latency and improving performance for distributed applications (Shi et al., 2016). This trend is particularly relevant for African markets where network latency to international data centers can be significant.

**Artificial Intelligence Integration:**
AI and machine learning capabilities are increasingly integrated into cloud platforms to provide intelligent automation, predictive analytics, and enhanced user experiences (Chen et al., 2019).

### 4.7 Regional Considerations for African Markets

**Infrastructure Challenges:**
Research by Chavula et al. (2014) highlighted unique infrastructure challenges in African markets:
- Limited fiber optic connectivity in rural areas
- Higher costs for international bandwidth
- Unreliable power infrastructure affecting data center operations
- Regulatory complexity across different countries

**Digital Divide Implications:**
The digital divide in African markets creates both challenges and opportunities for cloud service providers. Gillwald et al. (2018) identified key factors affecting technology adoption:
- Cost of internet access relative to income levels
- Digital literacy and technical skills availability
- Language and localization requirements
- Trust and security concerns

**Local Content and Data Sovereignty:**
Increasing focus on data sovereignty and local content requirements creates opportunities for regional cloud providers. African Union initiatives like the Digital Transformation Strategy emphasize the importance of local digital infrastructure development.

---

## 5. System Requirements

### 5.1 Functional Requirements

**User Management and Authentication:**

*FR-001: User Registration*
- The system shall allow new users to create accounts with email verification
- Registration shall support both individual and business account types
- Users shall provide required information including name, email, and contact details
- Business accounts shall require additional company information
- The system shall validate email uniqueness and format
- Password requirements shall enforce minimum security standards (8+ characters, mixed case, numbers)

*FR-002: User Authentication*
- The system shall authenticate users using email and password credentials
- Failed login attempts shall be tracked and limited to prevent brute force attacks
- Users shall have the option to remain logged in across browser sessions
- Password reset functionality shall be available via email verification
- Multi-factor authentication shall be supported for enhanced security

*FR-003: User Profile Management*
- Users shall be able to view and update their profile information
- Profile changes shall require email verification for security-sensitive updates
- Users shall be able to change passwords with current password verification
- Account deletion shall be available with appropriate data retention policies

**Service Management:**

*FR-004: Virtual Machine Provisioning*
- Users shall be able to create virtual machines with customizable specifications
- CPU, memory, and storage configurations shall be selectable from predefined options
- Operating system selection shall include Ubuntu, CentOS, and Windows Server
- VM deployment shall complete within 5 minutes of request submission
- Users shall receive access credentials and connection information upon deployment

*FR-005: Domain Registration*
- Users shall be able to search for domain availability across supported TLDs
- Domain registration shall support automatic DNS configuration
- Domain transfer functionality shall be available for existing domains
- DNS management interface shall allow A, CNAME, MX, and TXT record configuration
- Domain renewal notifications shall be sent 30, 7, and 1 days before expiration

*FR-006: Hosting Services*
- Users shall be able to select from shared, VPS, and dedicated hosting options
- Hosting plans shall include predefined resource allocations and feature sets
- File management interface shall support upload, download, and directory operations
- Database management shall be available for supported hosting plans
- SSL certificate provisioning shall be automated for all hosting services

*FR-007: Service Monitoring and Management*
- Users shall be able to view real-time status of all their services
- Service start, stop, and restart operations shall be available where applicable
- Resource usage monitoring shall provide CPU, memory, and bandwidth metrics
- Service configuration changes shall be possible through the web interface
- Backup and restore functionality shall be available for applicable services

**Billing and Financial Management:**

*FR-008: Billing System*
- The system shall track resource usage for all billable services
- Monthly invoices shall be generated automatically for all active accounts
- Usage-based billing shall be calculated based on actual resource consumption
- Payment processing shall support multiple payment methods
- Account balance tracking shall be maintained with real-time updates

*FR-009: Financial Reporting*
- Users shall be able to view current account balance and payment history
- Detailed usage reports shall be available for all services
- Cost projections shall be provided based on current usage patterns
- Invoice download shall be available in PDF format
- Payment receipts shall be automatically generated and emailed

**Administrative Functions:**

*FR-010: Customer Management*
- Administrators shall be able to view and manage all customer accounts
- Customer service history and support interactions shall be tracked
- Account status management shall allow activation, suspension, and termination
- Bulk operations shall be supported for common administrative tasks
- Customer communication tools shall be integrated into the admin interface

*FR-011: System Monitoring*
- Real-time system performance metrics shall be available to administrators
- Service health monitoring shall provide alerts for system issues
- Resource utilization reporting shall support capacity planning
- Security event logging shall track all administrative actions
- Automated backup verification shall ensure data protection

### 5.2 Non-Functional Requirements

**Performance Requirements:**

*NFR-001: Response Time*
- Web page load times shall not exceed 3 seconds under normal conditions
- API response times shall not exceed 500ms for standard operations
- Database queries shall complete within 100ms for 95% of requests
- File upload operations shall support concurrent transfers without degradation
- System shall maintain performance standards with up to 1000 concurrent users

*NFR-002: Throughput*
- The system shall support 10,000 page views per hour during peak usage
- API endpoints shall handle 1,000 requests per minute per endpoint
- File transfer operations shall achieve minimum 10 Mbps throughput
- Database shall support 500 transactions per second
- Email delivery shall process 1,000 messages per hour

*NFR-003: Scalability*
- System architecture shall support horizontal scaling of web and application tiers
- Database design shall accommodate 100,000 customer accounts
- Storage systems shall scale to petabyte capacity requirements
- Network infrastructure shall support 10 Gbps aggregate bandwidth
- Caching layers shall be implemented to reduce database load

**Reliability and Availability:**

*NFR-004: System Availability*
- System uptime shall exceed 99.9% measured monthly
- Planned maintenance windows shall not exceed 4 hours per month
- Unplanned downtime shall not exceed 1 hour per incident
- Service restoration shall complete within 30 minutes of issue identification
- Redundant systems shall ensure no single point of failure

*NFR-005: Data Integrity*
- All customer data shall be backed up daily with 30-day retention
- Database transactions shall maintain ACID properties
- Data corruption detection and recovery procedures shall be automated
- Cross-site replication shall ensure geographic data distribution
- Backup restoration testing shall be performed monthly

*NFR-006: Disaster Recovery*
- Recovery Time Objective (RTO) shall not exceed 4 hours
- Recovery Point Objective (RPO) shall not exceed 1 hour
- Disaster recovery procedures shall be documented and tested quarterly
- Geographic separation of primary and backup systems shall be maintained
- Automated failover capabilities shall be implemented for critical systems

**Security Requirements:**

*NFR-007: Authentication and Authorization*
- All user sessions shall be encrypted using TLS 1.3 or higher
- Password storage shall use bcrypt hashing with minimum 12 rounds
- Session tokens shall expire after 24 hours of inactivity
- Administrative access shall require multi-factor authentication
- API access shall be authenticated using OAuth 2.0 tokens

*NFR-008: Data Protection*
- All sensitive data shall be encrypted at rest using AES-256
- Database connections shall use encrypted channels
- Personal data handling shall comply with applicable privacy regulations
- Data retention policies shall be enforced automatically
- Secure data deletion procedures shall be implemented

*NFR-009: Network Security*
- Web Application Firewall (WAF) shall filter malicious traffic
- DDoS protection shall mitigate attacks up to 10 Gbps
- Intrusion detection systems shall monitor for security threats
- Network segmentation shall isolate customer environments
- Security event logging shall capture all access attempts

**Usability Requirements:**

*NFR-010: User Interface*
- Interface design shall be responsive across desktop, tablet, and mobile devices
- Navigation shall be intuitive for users with basic technical knowledge
- Error messages shall be clear and provide actionable guidance
- Help documentation shall be contextually available throughout the interface
- Accessibility standards (WCAG 2.1 AA) shall be met for all user interfaces

*NFR-011: Internationalization*
- System shall support Unicode character encoding (UTF-8)
- Date and time formats shall adapt to user locale preferences
- Currency display shall support multiple formats and symbols
- Text expansion capabilities shall accommodate translation requirements
- Right-to-left language support shall be available

**Compatibility Requirements:**

*NFR-012: Browser Support*
- System shall support Chrome, Firefox, Safari, and Edge browsers
- Minimum browser versions shall be maintained within 2 major releases
- JavaScript functionality shall degrade gracefully in older browsers
- Mobile browser support shall include iOS Safari and Android Chrome
- Browser compatibility testing shall be performed for each release

*NFR-013: Integration Requirements*
- RESTful APIs shall be provided for third-party integrations
- Webhook support shall enable real-time event notifications
- Standard data export formats (JSON, CSV, XML) shall be supported
- Single Sign-On (SSO) integration shall be available for enterprise customers
- Payment gateway integration shall support multiple providers

### 5.3 System Constraints

**Technical Constraints:**

*TC-001: Technology Stack*
- Frontend development shall use React 18+ and TypeScript
- Backend services shall be implemented using Node.js and Next.js
- Database systems shall use PostgreSQL for relational data
- Caching shall be implemented using Redis
- Container orchestration shall use Docker and Kubernetes

*TC-002: Infrastructure Constraints*
- Initial deployment shall be limited to Zimbabwe data centers
- Network connectivity shall utilize existing ZCHPC infrastructure
- Power requirements shall not exceed current facility capacity
- Cooling systems shall maintain optimal operating temperatures
- Physical security shall meet ISO 27001 requirements

**Regulatory Constraints:**

*TC-003: Compliance Requirements*
- Data protection shall comply with Zimbabwe Data Protection Act
- Financial transactions shall meet Reserve Bank of Zimbabwe regulations
- Telecommunications services shall comply with POTRAZ requirements
- Cross-border data transfers shall follow applicable international agreements
- Audit trails shall meet regulatory reporting requirements

*TC-004: Business Constraints*
- Initial budget allocation shall not exceed approved project funding
- Development timeline shall align with ZCHPC strategic objectives
- Staffing requirements shall utilize existing personnel where possible
- Third-party dependencies shall be minimized to reduce operational risk
- Intellectual property rights shall be maintained by ZCHPC

**Operational Constraints:**

*TC-005: Support Requirements*
- Customer support shall be available during business hours (8 AM - 6 PM WAT)
- Technical documentation shall be maintained in English
- Staff training requirements shall not exceed 40 hours per person
- Maintenance windows shall be scheduled during low-usage periods
- Change management procedures shall follow ITIL best practices

---

## 6. System Architecture

### 6.1 Architectural Overview

The ZCHPC Self-Service System employs a modern, scalable architecture designed to support high availability, performance, and maintainability. The architecture follows microservices principles while maintaining simplicity for initial deployment and future evolution.

**Architectural Principles:**

*Separation of Concerns:* The system is organized into distinct layers, each responsible for specific functionality. This separation enables independent development, testing, and deployment of different system components.

*Scalability by Design:* All components are designed to scale horizontally, allowing the system to grow with increasing user demand and service complexity.

*Security First:* Security considerations are integrated throughout the architecture rather than added as an afterthought, ensuring comprehensive protection of customer data and system resources.

*API-Centric Design:* All system functionality is exposed through well-defined APIs, enabling future integration with mobile applications, third-party services, and automated tools.

### 6.2 High-Level Architecture

The system architecture consists of several key layers:

**Presentation Layer:**
The presentation layer encompasses all user-facing interfaces, including the customer portal, administrative interface, and mobile-responsive components. This layer is implemented using modern web technologies to ensure optimal user experience across different devices and browsers.

**Application Layer:**
The application layer contains the core business logic and orchestrates interactions between different system components. This layer handles user requests, enforces business rules, and coordinates with external services.

**Service Layer:**
The service layer provides specialized functionality for different aspects of the system, including user management, service provisioning, billing, and monitoring. Each service is designed to be independently deployable and scalable.

**Data Layer:**
The data layer manages all persistent storage requirements, including customer information, service configurations, billing data, and system logs. This layer implements appropriate data models and ensures data consistency and integrity.

**Infrastructure Layer:**
The infrastructure layer provides the underlying computing, storage, and network resources required to support all other layers. This includes virtualization platforms, container orchestration, and monitoring systems.

### 6.3 Component Architecture

**Frontend Components:**

*Customer Portal:*
The customer portal serves as the primary interface for end-users to manage their services and account information. Key components include:

- Dashboard providing overview of account status and active services
- Service management interfaces for provisioning and configuring resources
- Billing and payment management functionality
- Support and documentation access
- User profile and account settings

*Administrative Interface:*
The administrative interface provides ZCHPC staff with comprehensive system management capabilities:

- Customer account management and support tools
- System monitoring and performance dashboards
- Service provisioning and configuration management
- Financial reporting and billing oversight
- Security monitoring and incident response tools

*Responsive Design Framework:*
All user interfaces are built using responsive design principles to ensure optimal experience across desktop, tablet, and mobile devices. The framework includes:

- Flexible grid systems that adapt to different screen sizes
- Touch-friendly interface elements for mobile devices
- Progressive enhancement for varying browser capabilities
- Accessibility features supporting assistive technologies

**Backend Services:**

*Authentication and Authorization Service:*
This service manages user identity, authentication, and access control throughout the system:

- User registration and email verification
- Secure password management with hashing and salting
- Session management and token-based authentication
- Role-based access control (RBAC) for different user types
- Multi-factor authentication for enhanced security

*Service Management Service:*
The service management service orchestrates the provisioning and management of customer services:

- Virtual machine lifecycle management (create, start, stop, delete)
- Domain registration and DNS management
- Hosting service provisioning and configuration
- Service monitoring and health checking
- Automated scaling and resource optimization

*Billing and Financial Service:*
This service handles all financial aspects of the platform:

- Usage tracking and metering for all services
- Invoice generation and payment processing
- Account balance management and credit limits
- Financial reporting and analytics
- Integration with external payment gateways

*Notification Service:*
The notification service manages all system communications:

- Email notifications for account activities and service updates
- SMS notifications for critical alerts and security events
- In-application notifications and messaging
- Webhook integrations for third-party systems
- Notification preferences and delivery management

### 6.4 Data Architecture

**Database Design:**

The system employs a hybrid database approach, utilizing different database technologies optimized for specific use cases:

*Primary Relational Database (PostgreSQL):*
The primary database stores structured data requiring ACID properties and complex relationships:

- Customer account information and profiles
- Service configurations and relationships
- Billing data and financial transactions
- User permissions and access control data
- Audit logs and compliance information

*Caching Layer (Redis):*
A distributed caching layer improves performance and reduces database load:

- Session data and user authentication tokens
- Frequently accessed configuration data
- Real-time metrics and monitoring data
- Temporary data for long-running operations
- Rate limiting and throttling information

*Time-Series Database (InfluxDB):*
Specialized storage for time-series data supports monitoring and analytics:

- System performance metrics and monitoring data
- Service usage statistics and billing metrics
- Security event logs and audit trails
- Customer behavior analytics
- Capacity planning and forecasting data

**Data Models:**

*Customer Data Model:*
\`\`\`sql
customers (
    id: UUID PRIMARY KEY,
    email: VARCHAR(255) UNIQUE NOT NULL,
    password_hash: VARCHAR(255) NOT NULL,
    first_name: VARCHAR(255) NOT NULL,
    last_name: VARCHAR(255) NOT NULL,
    company_name: VARCHAR(255),
    account_type: ENUM('individual', 'business'),
    status: ENUM('active', 'suspended', 'terminated'),
    created_at: TIMESTAMP DEFAULT NOW(),
    updated_at: TIMESTAMP DEFAULT NOW()
)
\`\`\`

*Service Data Model:*
\`\`\`sql
services (
    id: UUID PRIMARY KEY,
    customer_id: UUID REFERENCES customers(id),
    service_type: ENUM('vm', 'domain', 'hosting', 'security'),
    service_name: VARCHAR(255) NOT NULL,
    configuration: JSONB,
    status: ENUM('pending', 'active', 'suspended', 'terminated'),
    monthly_cost: DECIMAL(10,2),
    created_at: TIMESTAMP DEFAULT NOW(),
    updated_at: TIMESTAMP DEFAULT NOW()
)
\`\`\`

### 6.5 Security Architecture

**Multi-Layer Security Model:**

*Network Security:*
- Web Application Firewall (WAF) filtering malicious requests
- DDoS protection with rate limiting and traffic analysis
- Network segmentation isolating different system components
- VPN access for administrative functions
- Intrusion detection and prevention systems

*Application Security:*
- Input validation and sanitization for all user inputs
- SQL injection prevention through parameterized queries
- Cross-Site Scripting (XSS) protection with content security policies
- Cross-Site Request Forgery (CSRF) protection with token validation
- Secure session management with encrypted cookies

*Data Security:*
- Encryption at rest using AES-256 for sensitive data
- Encryption in transit using TLS 1.3 for all communications
- Database access controls with principle of least privilege
- Regular security audits and vulnerability assessments
- Secure backup and recovery procedures

**Authentication and Authorization Framework:**

*Multi-Factor Authentication (MFA):*
- Time-based One-Time Password (TOTP) support
- SMS-based verification for account recovery
- Email-based verification for sensitive operations
- Hardware token support for administrative accounts
- Biometric authentication for mobile applications

*Role-Based Access Control (RBAC):*
- Hierarchical role definitions with inheritance
- Fine-grained permissions for specific operations
- Dynamic role assignment based on context
- Audit logging for all permission changes
- Regular access reviews and certification

### 6.6 Integration Architecture

**API Design:**

*RESTful API Standards:*
- Consistent URL patterns following REST conventions
- HTTP status codes indicating operation results
- JSON data format for request and response payloads
- Comprehensive error handling with descriptive messages
- API versioning to support backward compatibility

*Authentication and Rate Limiting:*
- OAuth 2.0 token-based authentication for API access
- Rate limiting to prevent abuse and ensure fair usage
- API key management for third-party integrations
- Request throttling based on customer tier and usage patterns
- Comprehensive API documentation and examples

**External Service Integration:**

*Payment Gateway Integration:*
- Support for multiple payment processors (Stripe, PayPal, local gateways)
- Secure tokenization of payment information
- Automated recurring billing for subscription services
- Real-time payment status updates and notifications
- Comprehensive financial reporting and reconciliation

*Domain Registration Integration:*
- Integration with domain registrars for real-time availability checking
- Automated domain registration and renewal processes
- DNS management through registrar APIs
- Domain transfer facilitation and status tracking
- WHOIS privacy protection and management

*Infrastructure Integration:*
- Virtualization platform APIs for VM provisioning
- Cloud storage integration for backup and file management
- Monitoring system integration for real-time alerting
- Content delivery network (CDN) integration for performance
- Email service integration for reliable message delivery

### 6.7 Deployment Architecture

**Containerization Strategy:**

*Docker Implementation:*
- Application components packaged as Docker containers
- Multi-stage builds for optimized container images
- Container registry for version management and distribution
- Health checks and monitoring for container lifecycle management
- Resource limits and quotas for predictable performance

*Kubernetes Orchestration:*
- Container orchestration using Kubernetes clusters
- Automated scaling based on resource utilization and demand
- Rolling deployments for zero-downtime updates
- Service discovery and load balancing for high availability
- Persistent volume management for stateful services

**Environment Management:**

*Development Environment:*
- Local development setup using Docker Compose
- Automated testing and continuous integration pipelines
- Code quality checks and security scanning
- Feature branch deployments for testing and review
- Database migration and seed data management

*Staging Environment:*
- Production-like environment for final testing and validation
- Automated deployment from development branches
- Performance testing and load simulation
- Security testing and vulnerability assessment
- User acceptance testing and stakeholder review

*Production Environment:*
- High-availability deployment across multiple nodes
- Automated monitoring and alerting for system health
- Backup and disaster recovery procedures
- Security hardening and compliance validation
- Capacity monitoring and scaling automation

---

## 7. Technology Stack

### 7.1 Frontend Technologies

**React 18 and Modern JavaScript:**

The frontend is built using React 18, leveraging the latest features and performance improvements of this mature JavaScript library. React's component-based architecture enables the creation of reusable, maintainable user interface elements that can be composed into complex applications.

*Key React 18 Features Utilized:*
- Concurrent rendering for improved user experience and performance
- Automatic batching of state updates to reduce re-renders
- Suspense for data fetching with graceful loading states
- Server-side rendering (SSR) for improved initial page load times
- React DevTools integration for development and debugging

*Component Architecture:*
The application follows a hierarchical component structure with clear separation of concerns:

- **Container Components:** Handle data fetching and state management
- **Presentation Components:** Focus on UI rendering and user interaction
- **Utility Components:** Provide reusable functionality across the application
- **Layout Components:** Define consistent page structure and navigation
- **Form Components:** Handle user input validation and submission

**TypeScript Integration:**

TypeScript provides static type checking and enhanced developer experience throughout the frontend codebase:

*Benefits of TypeScript Implementation:*
- Compile-time error detection reducing runtime bugs
- Enhanced IDE support with intelligent code completion
- Self-documenting code through type definitions
- Improved refactoring capabilities with type safety
- Better collaboration through explicit interface contracts

*Type System Design:*
\`\`\`typescript
// Customer interface definition
interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  accountType: 'individual' | 'business';
  status: 'active' | 'suspended' | 'terminated';
  createdAt: Date;
  updatedAt: Date;
}

// Service configuration types
type ServiceType = 'virtual-machine' | 'domain-registration' | 'cloud-hosting' | 'web-hosting';

interface ServiceConfiguration {
  serviceType: ServiceType;
  name: string;
  specifications: Record<string, any>;
  monthlyCost: number;
}
\`\`\`

**Next.js Framework:**

Next.js provides the foundation for the React application, offering server-side rendering, routing, and optimization features:

*Next.js Features Leveraged:*
- File-based routing system for intuitive navigation structure
- API routes for backend functionality integration
- Image optimization for improved performance
- Built-in CSS and Sass support with module system
- Automatic code splitting for optimal bundle sizes

*Performance Optimizations:*
- Static site generation (SSG) for marketing pages
- Incremental static regeneration (ISR) for dynamic content
- Automatic image optimization and lazy loading
- Bundle analysis and optimization recommendations
- Web Vitals monitoring and optimization

**Styling and UI Framework:**

*Tailwind CSS Implementation:*
Tailwind CSS provides utility-first styling approach enabling rapid UI development:

- Responsive design utilities for mobile-first development
- Consistent design system through configuration
- Purging unused styles for optimal bundle size
- Custom component classes for reusable patterns
- Dark mode support for enhanced user experience

*Component Library Integration:*
Radix UI provides accessible, unstyled components that serve as building blocks:

- Keyboard navigation and screen reader support
- Focus management and ARIA attributes
- Customizable styling while maintaining accessibility
- Consistent behavior across different browsers
- Comprehensive testing and documentation

### 7.2 Backend Technologies

**Node.js Runtime Environment:**

Node.js provides the server-side JavaScript runtime, enabling full-stack JavaScript development:

*Node.js Advantages:*
- Single language across frontend and backend reducing context switching
- Large ecosystem of packages through npm registry
- Event-driven, non-blocking I/O for high concurrency
- Strong community support and continuous development
- Excellent performance for I/O-intensive applications

*Runtime Configuration:*
- Node.js version 18+ for latest features and security updates
- Memory management optimization for production workloads
- Process clustering for multi-core utilization
- Environment-specific configuration management
- Comprehensive logging and monitoring integration

**Next.js API Routes:**

Next.js API routes provide serverless-style backend functionality:

*API Route Benefits:*
- Automatic routing based on file system structure
- Built-in request/response handling with TypeScript support
- Middleware support for authentication and validation
- Easy deployment and scaling options
- Integration with frontend components and data fetching

*API Design Patterns:*
\`\`\`typescript
// Example API route structure
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Authentication middleware
  const user = await authenticateRequest(req);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Request method handling
  switch (req.method) {
    case 'GET':
      return handleGetRequest(req, res, user);
    case 'POST':
      return handlePostRequest(req, res, user);
    default:
      return res.status(405).json({ error: 'Method not allowed' });
  }
}
\`\`\`

### 7.3 Database Technologies

**PostgreSQL Primary Database:**

PostgreSQL serves as the primary relational database, providing ACID compliance and advanced features:

*PostgreSQL Features Utilized:*
- JSONB data type for flexible schema design
- Advanced indexing strategies for query optimization
- Full-text search capabilities for content discovery
- Row-level security for multi-tenant data isolation
- Comprehensive backup and point-in-time recovery

*Database Design Principles:*
- Normalized schema design for data integrity
- Appropriate indexing strategy for query performance
- Foreign key constraints for referential integrity
- Stored procedures for complex business logic
- Database migrations for schema version control

**Redis Caching Layer:**

Redis provides high-performance caching and session storage:

*Redis Use Cases:*
- Session storage for user authentication state
- Caching frequently accessed data to reduce database load
- Rate limiting and throttling implementation
- Real-time analytics and counters
- Pub/sub messaging for real-time features

*Caching Strategies:*
- Cache-aside pattern for flexible data management
- Write-through caching for critical data consistency
- TTL (Time To Live) configuration for automatic expiration
- Cache invalidation strategies for data freshness
- Monitoring and alerting for cache performance

### 7.4 Development Tools and Workflow

**Version Control and Collaboration:**

*Git Workflow:*
- Feature branch workflow for parallel development
- Pull request reviews for code quality assurance
- Automated testing on all branches before merging
- Semantic versioning for release management
- Comprehensive commit message standards

*Code Quality Tools:*
- ESLint for JavaScript/TypeScript code linting
- Prettier for consistent code formatting
- Husky for Git hooks and pre-commit validation
- TypeScript compiler for static type checking
- SonarQube for code quality and security analysis

**Testing Framework:**

*Testing Strategy:*
- Unit tests using Jest for individual component testing
- Integration tests for API endpoint validation
- End-to-end tests using Playwright for user workflow validation
- Performance testing for load and stress scenarios
- Security testing for vulnerability assessment

*Test Coverage and Quality:*
- Minimum 80% code coverage requirement
- Automated test execution in CI/CD pipeline
- Test data management and cleanup procedures
- Mock services for external dependency testing
- Continuous monitoring of test execution metrics

**Build and Deployment Pipeline:**

*Continuous Integration:*
- Automated builds triggered by code commits
- Parallel test execution for faster feedback
- Code quality gates preventing low-quality merges
- Security scanning for dependency vulnerabilities
- Artifact generation and storage for deployment

*Continuous Deployment:*
- Environment-specific deployment configurations
- Blue-green deployment strategy for zero-downtime updates
- Automated rollback procedures for failed deployments
- Infrastructure as Code (IaC) for consistent environments
- Monitoring and alerting for deployment health

### 7.5 Infrastructure and DevOps

**Containerization with Docker:**

*Container Strategy:*
- Multi-stage Docker builds for optimized image sizes
- Base image security scanning and updates
- Container resource limits and health checks
- Registry management for image distribution
- Container orchestration with Kubernetes

*Docker Configuration:*
\`\`\`dockerfile
# Multi-stage build example
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS runtime
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

**Monitoring and Observability:**

*Application Monitoring:*
- Real-time performance metrics collection
- Error tracking and alerting systems
- User behavior analytics and insights
- Custom dashboards for business metrics
- Automated anomaly detection and response

*Infrastructure Monitoring:*
- Server resource utilization tracking
- Network performance and latency monitoring
- Database performance and query analysis
- Security event logging and analysis
- Capacity planning and forecasting tools

**Security Tools and Practices:**

*Security Scanning:*
- Dependency vulnerability scanning with Snyk
- Container image security analysis
- Static Application Security Testing (SAST)
- Dynamic Application Security Testing (DAST)
- Infrastructure security compliance checking

*Security Monitoring:*
- Web Application Firewall (WAF) with custom rules
- Intrusion Detection System (IDS) for threat monitoring
- Security Information and Event Management (SIEM)
- Automated incident response procedures
- Regular security audits and penetration testing

### 7.6 Third-Party Integrations

**Payment Processing:**

*Payment Gateway Integration:*
- Stripe for international credit card processing
- PayPal for alternative payment methods
- Local payment gateways for regional support
- Cryptocurrency payment options for modern users
- Automated recurring billing and subscription management

*Financial Management:*
- Automated invoice generation and delivery
- Tax calculation and compliance reporting
- Multi-currency support for international customers
- Financial reporting and analytics dashboards
- Integration with accounting systems

**Communication Services:**

*Email Services:*
- Transactional email delivery with high deliverability
- Email template management and personalization
- Bounce and complaint handling automation
- Email analytics and engagement tracking
- GDPR-compliant unsubscribe management

*SMS and Notifications:*
- SMS delivery for critical alerts and verification
- Push notifications for mobile applications
- In-app notification system for user engagement
- Webhook integrations for third-party systems
- Notification preference management

**External APIs and Services:**

*Domain Registration:*
- Integration with multiple domain registrars
- Real-time domain availability checking
- Automated domain registration and renewal
- DNS management and configuration
- Domain transfer facilitation and tracking

*Infrastructure Services:*
- Cloud provider APIs for resource provisioning
- CDN integration for global content delivery
- Backup and disaster recovery services
- Monitoring and alerting service integrations
- Security service APIs for threat intelligence

---

## 8. Database Design

### 8.1 Database Architecture Overview

The ZCHPC Self-Service System employs a carefully designed database architecture that balances performance, scalability, and data integrity. The design follows relational database principles while incorporating modern features like JSONB for flexible schema requirements and advanced indexing strategies for optimal query performance.

**Design Principles:**

*Normalization Strategy:*
The database design follows Third Normal Form (3NF) principles to eliminate data redundancy while maintaining query performance. Strategic denormalization is applied in specific cases where read performance is critical and data consistency can be maintained through application logic.

*Data Integrity:*
Comprehensive foreign key constraints ensure referential integrity across all related tables. Check constraints validate data values at the database level, providing an additional layer of data quality assurance beyond application-level validation.

*Performance Optimization:*
Indexing strategies are implemented based on query patterns and performance requirements. Composite indexes support complex queries while partial indexes optimize storage for conditional data access patterns.

*Scalability Considerations:*
The schema design anticipates future growth with appropriate data types and partitioning strategies. JSONB fields provide flexibility for evolving requirements without requiring schema migrations.

### 8.2 Core Entity Relationships

**Customer Management Schema:**

The customer management schema forms the foundation of the system, storing all user-related information and account details:

\`\`\`sql
-- Customers table: Core user account information
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    company_name VARCHAR(255),
    company_type VARCHAR(100),
    industry VARCHAR(100),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    postal_code VARCHAR(20),
    account_type VARCHAR(50) DEFAULT 'individual' 
        CHECK (account_type IN ('individual', 'business')),
    newsletter_subscribed BOOLEAN DEFAULT FALSE,
    terms_accepted BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'active' 
        CHECK (status IN ('active', 'suspended', 'pending', 'terminated')),
    balance DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Indexes for performance optimization
    CONSTRAINT customers_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT customers_balance_non_negative CHECK (balance >= 0)
);

-- Customer profiles: Extended profile information
CREATE TABLE customer_profiles (
    customer_id UUID PRIMARY KEY REFERENCES customers(id) ON DELETE CASCADE,
    avatar_url VARCHAR(500),
    timezone VARCHAR(50) DEFAULT 'UTC',
    language_preference VARCHAR(10) DEFAULT 'en',
    notification_preferences JSONB DEFAULT '{}',
    billing_address JSONB,
    emergency_contact JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

**Service Management Schema:**

The service management schema handles all customer services and their configurations:

\`\`\`sql
-- Services table: Core service information
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    service_type VARCHAR(50) NOT NULL 
        CHECK (service_type IN ('virtual-machine', 'domain-registration', 'cloud-hosting', 'web-hosting', 'security')),
    service_name VARCHAR(255) NOT NULL,
    display_name VARCHAR(255),
    description TEXT,
    configuration JSONB NOT NULL DEFAULT '{}',
    status VARCHAR(50) DEFAULT 'pending' 
        CHECK (status IN ('pending', 'provisioning', 'active', 'suspended', 'terminated', 'error')),
    monthly_cost DECIMAL(10, 2) DEFAULT 0.00,
    setup_cost DECIMAL(10, 2) DEFAULT 0.00,
    billing_cycle VARCHAR(20) DEFAULT 'monthly' 
        CHECK (billing_cycle IN ('hourly', 'daily', 'monthly', 'yearly')),
    auto_renew BOOLEAN DEFAULT TRUE,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Composite index for customer service queries
    CONSTRAINT services_cost_non_negative CHECK (monthly_cost >= 0 AND setup_cost >= 0)
);

-- Service configurations: Detailed service specifications
CREATE TABLE service_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    configuration_key VARCHAR(100) NOT NULL,
    configuration_value JSONB NOT NULL,
    is_encrypted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(service_id, configuration_key)
);

-- Service usage tracking
CREATE TABLE service_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    usage_type VARCHAR(50) NOT NULL,
    usage_value DECIMAL(15, 6) NOT NULL,
    usage_unit VARCHAR(20) NOT NULL,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    billing_period DATE NOT NULL,
    
    -- Index for billing queries
    INDEX idx_service_usage_billing (service_id, billing_period, usage_type)
);
\`\`\`

### 8.3 Billing and Financial Schema

The billing schema manages all financial transactions, invoicing, and payment processing:

\`\`\`sql
-- Invoices: Customer billing information
CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'draft' 
        CHECK (status IN ('draft', 'sent', 'paid', 'overdue', 'cancelled', 'refunded')),
    subtotal DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    tax_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    discount_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'USD',
    billing_period_start DATE NOT NULL,
    billing_period_end DATE NOT NULL,
    due_date DATE NOT NULL,
    paid_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT invoices_amounts_non_negative CHECK (
        subtotal >= 0 AND tax_amount >= 0 AND 
        discount_amount >= 0 AND total_amount >= 0
    )
);

-- Invoice line items: Detailed billing breakdown
CREATE TABLE invoice_line_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
    service_id UUID REFERENCES services(id) ON DELETE SET NULL,
    description VARCHAR(500) NOT NULL,
    quantity DECIMAL(10, 3) NOT NULL DEFAULT 1.000,
    unit_price DECIMAL(10, 2) NOT NULL,
    line_total DECIMAL(10, 2) NOT NULL,
    billing_period_start DATE,
    billing_period_end DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT line_items_positive_values CHECK (
        quantity > 0 AND unit_price >= 0 AND line_total >= 0
    )
);

-- Payments: Payment transaction records
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
    invoice_id UUID REFERENCES invoices(id) ON DELETE SET NULL,
    payment_method VARCHAR(50) NOT NULL,
    payment_processor VARCHAR(50) NOT NULL,
    processor_transaction_id VARCHAR(255),
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    status VARCHAR(20) DEFAULT 'pending' 
        CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded')),
    failure_reason TEXT,
    processed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT payments_positive_amount CHECK (amount > 0)
);
\`\`\`

### 8.4 System Administration Schema

The administration schema supports system management, monitoring, and audit requirements:

\`\`\`sql
-- System users: Administrative user accounts
CREATE TABLE system_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL 
        CHECK (role IN ('admin', 'support', 'billing', 'technical', 'readonly')),
    is_active BOOLEAN DEFAULT TRUE,
    last_login_at TIMESTAMP WITH TIME ZONE,
    password_changed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Audit logs: System activity tracking
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES system_users(id) ON DELETE SET NULL,
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50) NOT NULL,
    resource_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index for audit queries
    INDEX idx_audit_logs_user_action (user_id, action, created_at),
    INDEX idx_audit_logs_resource (resource_type, resource_id, created_at)
);

-- System configurations: Application settings
CREATE TABLE system_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    config_key VARCHAR(100) UNIQUE NOT NULL,
    config_value JSONB NOT NULL,
    description TEXT,
    is_encrypted BOOLEAN DEFAULT FALSE,
    is_public BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

### 8.5 Performance Optimization

**Indexing Strategy:**

Comprehensive indexing ensures optimal query performance across all common access patterns:

\`\`\`sql
-- Customer-related indexes
CREATE INDEX idx_customers_email ON customers(email);
CREATE INDEX idx_customers_status ON customers(status);
CREATE INDEX idx_customers_account_type ON customers(account_type);
CREATE INDEX idx_customers_created_at ON customers(created_at);

-- Service-related indexes
CREATE INDEX idx_services_customer_id ON services(customer_id);
CREATE INDEX idx_services_type_status ON services(service_type, status);
CREATE INDEX idx_services_status_expires ON services(status, expires_at) 
    WHERE expires_at IS NOT NULL;
CREATE INDEX idx_services_customer_type ON services(customer_id, service_type);

-- Billing-related indexes
CREATE INDEX idx_invoices_customer_status ON invoices(customer_id, status);
CREATE INDEX idx_invoices_due_date ON invoices(due_date) WHERE status IN ('sent', 'overdue');
CREATE INDEX idx_payments_customer_status ON payments(customer_id, status);
CREATE INDEX idx_payments_processor_id ON payments(payment_processor, processor_transaction_id);

-- Usage tracking indexes
CREATE INDEX idx_service_usage_service_period ON service_usage(service_id, billing_period);
CREATE INDEX idx_service_usage_recorded_at ON service_usage(recorded_at);

-- Audit and monitoring indexes
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);
CREATE INDEX idx_audit_logs_user_created ON audit_logs(user_id, created_at);
CREATE INDEX idx_audit_logs_customer_created ON audit_logs(customer_id, created_at);
\`\`\`

**Query Optimization Techniques:**

*Partial Indexes:*
Partial indexes improve performance for frequently filtered queries:

\`\`\`sql
-- Index only active services for dashboard queries
CREATE INDEX idx_services_active_customer ON services(customer_id, created_at) 
    WHERE status = 'active';

-- Index unpaid invoices for billing processes
CREATE INDEX idx_invoices_unpaid ON invoices(customer_id, due_date) 
    WHERE status IN ('sent', 'overdue');

-- Index recent audit logs for security monitoring
CREATE INDEX idx_audit_logs_recent ON audit_logs(created_at, action) 
    WHERE created_at > CURRENT_TIMESTAMP - INTERVAL '30 days';
\`\`\`

*JSONB Indexing:*
GIN indexes support efficient queries on JSONB columns:

\`\`\`sql
-- Index service configurations for flexible querying
CREATE INDEX idx_services_configuration ON services USING GIN (configuration);
CREATE INDEX idx_service_configurations_value ON service_configurations USING GIN (configuration_value);

-- Index notification preferences for user management
CREATE INDEX idx_customer_profiles_notifications ON customer_profiles USING GIN (notification_preferences);
\`\`\`

### 8.6 Data Integrity and Constraints

**Referential Integrity:**

Foreign key constraints ensure data consistency across related tables:

\`\`\`sql
-- Cascade deletes for dependent data
ALTER TABLE customer_profiles 
    ADD CONSTRAINT fk_customer_profiles_customer 
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE;

ALTER TABLE services 
    ADD CONSTRAINT fk_services_customer 
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE;

-- Restrict deletes for financial data
ALTER TABLE invoices 
    ADD CONSTRAINT fk_invoices_customer 
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT;

ALTER TABLE payments 
    ADD CONSTRAINT fk_payments_customer 
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT;
\`\`\`

**Data Validation:**

Check constraints enforce business rules at the database level:

\`\`\`sql
-- Email format validation
ALTER TABLE customers 
    ADD CONSTRAINT chk_customers_email_format 
    CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- Positive financial amounts
ALTER TABLE invoices 
    ADD CONSTRAINT chk_invoices_total_calculation 
    CHECK (total_amount = subtotal + tax_amount - discount_amount);

-- Service status transitions
ALTER TABLE services 
    ADD CONSTRAINT chk_services_status_valid 
    CHECK (status IN ('pending', 'provisioning', 'active', 'suspended', 'terminated', 'error'));

-- Date consistency
ALTER TABLE invoices 
    ADD CONSTRAINT chk_invoices_date_order 
    CHECK (billing_period_start <= billing_period_end AND billing_period_end <= due_date);
\`\`\`

### 8.7 Security and Privacy

**Data Encryption:**

Sensitive data is protected through encryption at rest and in transit:

\`\`\`sql
-- Encrypted configuration storage
CREATE TABLE encrypted_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    config_key VARCHAR(100) NOT NULL,
    encrypted_value BYTEA NOT NULL,
    encryption_key_id VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(service_id, config_key)
);
\`\`\`

**Access Control:**

Row-level security policies ensure data isolation between customers:

\`\`\`sql
-- Enable row-level security
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- Customer data access policy
CREATE POLICY customer_data_access ON customers
    FOR ALL TO application_role
    USING (id = current_setting('app.current_customer_id')::UUID);

-- Service data access policy
CREATE POLICY service_data_access ON services
    FOR ALL TO application_role
    USING (customer_id = current_setting('app.current_customer_id')::UUID);

-- Invoice data access policy
CREATE POLICY invoice_data_access ON invoices
    FOR ALL TO application_role
    USING (customer_id = current_setting('app.current_customer_id')::UUID);
\`\`\`

**Audit Trail:**

Comprehensive audit logging tracks all data modifications:

\`\`\`sql
-- Audit trigger function
CREATE OR REPLACE FUNCTION audit_trigger_function()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audit_logs (
        user_id,
        action,
        resource_type,
        resource_id,
        old_values,
        new_values,
        created_at
    ) VALUES (
        current_setting('app.current_user_id', true)::UUID,
        TG_OP,
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        CASE WHEN TG_OP = 'DELETE' THEN to_jsonb(OLD) ELSE NULL END,
        CASE WHEN TG_OP IN ('INSERT', 'UPDATE') THEN to_jsonb(NEW) ELSE NULL END,
        CURRENT_TIMESTAMP
    );
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Apply audit triggers to sensitive tables
CREATE TRIGGER audit_customers AFTER INSERT OR UPDATE OR DELETE ON customers
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

CREATE TRIGGER audit_services AFTER INSERT OR UPDATE OR DELETE ON services
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

CREATE TRIGGER audit_payments AFTER INSERT OR UPDATE OR DELETE ON payments
    FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();
\`\`\`

### 8.8 Backup and Recovery Strategy

**Automated Backup Procedures:**

The database backup strategy ensures data protection and business continuity:

\`\`\`sql
-- Backup configuration table
CREATE TABLE backup_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    backup_type VARCHAR(20) NOT NULL CHECK (backup_type IN ('full', 'incremental', 'differential')),
    schedule_cron VARCHAR(100) NOT NULL,
    retention_days INTEGER NOT NULL DEFAULT 30,
    storage_location VARCHAR(500) NOT NULL,
    encryption_enabled BOOLEAN DEFAULT TRUE,
    compression_enabled BOOLEAN DEFAULT TRUE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Backup execution log
CREATE TABLE backup_executions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    backup_config_id UUID NOT NULL REFERENCES backup_configurations(id),
    backup_size_bytes BIGINT,
    backup_duration_seconds INTEGER,
    status VARCHAR(20) DEFAULT 'running' 
        CHECK (status IN ('running', 'completed', 'failed', 'cancelled')),
    error_message TEXT,
    backup_file_path VARCHAR(1000),
    checksum VARCHAR(128),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE
);
\`\`\`

**Point-in-Time Recovery:**

PostgreSQL's Write-Ahead Logging (WAL) enables point-in-time recovery:

\`\`\`sql
-- WAL archiving configuration
ALTER SYSTEM SET archive_mode = 'on';
ALTER SYSTEM SET archive_command = 'cp %p /backup/wal_archive/%f';
ALTER SYSTEM SET wal_level = 'replica';
ALTER SYSTEM SET max_wal_senders = 3;
ALTER SYSTEM SET checkpoint_completion_target = 0.9;
\`\`\`

### 8.9 Database Maintenance and Monitoring

**Performance Monitoring:**

Regular monitoring ensures optimal database performance:

\`\`\`sql
-- Query performance tracking
CREATE TABLE query_performance_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    query_hash VARCHAR(64) NOT NULL,
    query_text TEXT NOT NULL,
    execution_time_ms DECIMAL(10, 3) NOT NULL,
    rows_examined BIGINT,
    rows_returned BIGINT,
    database_name VARCHAR(100),
    user_name VARCHAR(100),
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_query_perf_hash_time (query_hash, executed_at),
    INDEX idx_query_perf_execution_time (execution_time_ms DESC)
);

-- Database statistics view
CREATE VIEW database_statistics AS
SELECT 
    schemaname,
    tablename,
    n_tup_ins as inserts,
    n_tup_upd as updates,
    n_tup_del as deletes,
    n_live_tup as live_tuples,
    n_dead_tup as dead_tuples,
    last_vacuum,
    last_autovacuum,
    last_analyze,
    last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_live_tup DESC;
\`\`\`

**Automated Maintenance Tasks:**

\`\`\`sql
-- Maintenance schedule table
CREATE TABLE maintenance_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_name VARCHAR(100) NOT NULL,
    task_type VARCHAR(50) NOT NULL 
        CHECK (task_type IN ('vacuum', 'analyze', 'reindex', 'cleanup')),
    target_tables TEXT[],
    schedule_cron VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    last_execution TIMESTAMP WITH TIME ZONE,
    next_execution TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Maintenance execution log
CREATE TABLE maintenance_executions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    schedule_id UUID NOT NULL REFERENCES maintenance_schedules(id),
    execution_duration_seconds INTEGER,
    status VARCHAR(20) DEFAULT 'running',
    log_output TEXT,
    error_message TEXT,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE
);
\`\`\`

---

## 9. User Interface Design

### 9.1 Design Philosophy and Principles

The user interface design for the ZCHPC Self-Service System is guided by principles of simplicity, accessibility, and efficiency. The design philosophy centers on making complex technical processes accessible to users with varying levels of technical expertise while maintaining the power and flexibility required by advanced users.

**Core Design Principles:**

*User-Centered Design:*
Every interface element is designed with the end user's goals and context in mind. User research and testing inform design decisions, ensuring that the interface serves real user needs rather than technical convenience.

*Progressive Disclosure:*
Complex functionality is revealed progressively, allowing novice users to accomplish basic tasks without being overwhelmed by advanced options. Expert users can access detailed controls when needed.

*Consistency and Predictability:*
Interface patterns, terminology, and behaviors remain consistent throughout the application, reducing cognitive load and enabling users to transfer knowledge between different sections.

*Accessibility First:*
The interface is designed to be accessible to users with disabilities, following WCAG 2.1 AA guidelines and ensuring compatibility with assistive technologies.

*Mobile-First Responsive Design:*
The interface adapts seamlessly across device sizes, with touch-friendly interactions and optimized layouts for mobile, tablet, and desktop usage.

### 9.2 Visual Design System

**Color Palette and Branding:**

The visual design reflects ZCHPC's brand identity while ensuring optimal usability and accessibility:

*Primary Colors:*
- ZCHPC Blue (#0066CC): Primary brand color used for key actions and navigation
- Success Green (#10B981): Indicates successful operations and positive states
- Warning Orange (#F59E0B): Alerts users to important information requiring attention
- Error Red (#EF4444): Communicates errors and critical issues
- Neutral Gray Scale: Provides hierarchy and structure throughout the interface

*Color Usage Guidelines:*
\`\`\`css
:root {
  /* Primary Brand Colors */
  --zchpc-blue: #0066CC;
  --zchpc-blue-light: #3B82F6;
  --zchpc-blue-dark: #1E40AF;
  
  /* Semantic Colors */
  --success: #10B981;
  --warning: #F59E0B;
  --error: #EF4444;
  --info: #3B82F6;
  
  /* Neutral Colors */
  --gray-50: #F9FAFB;
  --gray-100: #F3F4F6;
  --gray-200: #E5E7EB;
  --gray-300: #D1D5DB;
  --gray-400: #9CA3AF;
  --gray-500: #6B7280;
  --gray-600: #4B5563;
  --gray-700: #374151;
  --gray-800: #1F2937;
  --gray-900: #111827;
  
  /* Background Colors */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F9FAFB;
  --bg-tertiary: #F3F4F6;
}
\`\`\`

**Typography System:**

A carefully selected typography hierarchy ensures readability and visual hierarchy:

*Font Selection:*
- Primary Font: Inter (system font with excellent readability)
- Monospace Font: JetBrains Mono (for code and technical content)

*Typography Scale:*
\`\`\`css
.typography-scale {
  /* Headings */
  --text-4xl: 2.25rem; /* 36px - Page titles */
  --text-3xl: 1.875rem; /* 30px - Section headers */
  --text-2xl: 1.5rem; /* 24px - Subsection headers */
  --text-xl: 1.25rem; /* 20px - Card titles */
  --text-lg: 1.125rem; /* 18px - Large body text */
  
  /* Body Text */
  --text-base: 1rem; /* 16px - Default body text */
  --text-sm: 0.875rem; /* 14px - Small text */
  --text-xs: 0.75rem; /* 12px - Captions and labels */
  
  /* Line Heights */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;
}
\`\`\`

**Spacing and Layout System:**

Consistent spacing creates visual rhythm and hierarchy:

\`\`\`css
.spacing-system {
  /* Base spacing unit: 4px */
  --space-1: 0.25rem; /* 4px */
  --space-2: 0.5rem; /* 8px */
  --space-3: 0.75rem; /* 12px */
  --space-4: 1rem; /* 16px */
  --space-5: 1.25rem; /* 20px */
  --space-6: 1.5rem; /* 24px */
  --space-8: 2rem; /* 32px */
  --space-10: 2.5rem; /* 40px */
  --space-12: 3rem; /* 48px */
  --space-16: 4rem; /* 64px */
  --space-20: 5rem; /* 80px */
  --space-24: 6rem; /* 96px */
}
\`\`\`

### 9.3 Component Library and Design Patterns

**Base Components:**

The interface is built using a comprehensive component library that ensures consistency and reusability:

*Button Components:*
\`\`\`typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  children,
  onClick
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-zchpc-blue text-white hover:bg-zchpc-blue-dark focus:ring-zchpc-blue',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500',
    outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-zchpc-blue',
    ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
    destructive: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500'
  };
  
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <LoadingSpinner className="mr-2" />}
      {icon && !loading && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};
\`\`\`

*Form Components:*
\`\`\`typescript
interface InputProps {
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  helpText?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  helpText
}) => {
  const inputId = `input-${Math.random().toString(36).substr(2, 9)}`;
  
  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`
          block w-full px-3 py-2 border rounded-lg shadow-sm
          focus:outline-none focus:ring-2 focus:ring-zchpc-blue focus:border-zchpc-blue
          ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'}
          ${disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : 'bg-white'}
        `}
        aria-describedby={error ? `${inputId}-error` : helpText ? `${inputId}-help` : undefined}
        aria-invalid={error ? 'true' : 'false'}
      />
      
      {error && (
        <p id={`${inputId}-error`} className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      
      {helpText && !error && (
        <p id={`${inputId}-help`} className="text-sm text-gray-500">
          {helpText}
        </p>
      )}
    </div>
  );
};
\`\`\`

**Layout Components:**

*Dashboard Layout:*
\`\`\`typescript
interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  header?: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  sidebar,
  header
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {header && (
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {header}
          </div>
        </header>
      )}
      
      <div className="flex">
        {sidebar && (
          <aside className="w-64 bg-white shadow-sm border-r border-gray-200 min-h-screen">
            {sidebar}
          </aside>
        )}
        
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
\`\`\`

### 9.4 User Experience Patterns

**Navigation Design:**

The navigation system provides clear wayfinding and easy access to all system functionality:

*Primary Navigation:*
- Dashboard: Overview of account status and quick actions
- Services: Management of all customer services
- Billing: Financial information and payment management
- Support: Help resources and contact options
- Account: Profile and settings management

*Breadcrumb Navigation:*
\`\`\`typescript
interface BreadcrumbProps {
  items: Array<{
    label: string;
    href?: string;
    current?: boolean;
  }>;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <ChevronRightIcon className="h-4 w-4 text-gray-400 mx-2" />
            )}
            
            {item.current ? (
              <span className="text-gray-500 font-medium" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href || '#'}
                className="text-zchpc-blue hover:text-zchpc-blue-dark font-medium"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
\`\`\`

**Data Display Patterns:**

*Service Cards:*
\`\`\`typescript
interface ServiceCardProps {
  service: {
    id: string;
    name: string;
    type: string;
    status: 'active' | 'pending' | 'suspended' | 'terminated';
    monthlyCost: number;
    createdAt: string;
  };
  onManage: (serviceId: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onManage }) => {
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    suspended: 'bg-red-100 text-red-800',
    terminated: 'bg-gray-100 text-gray-800'
  };
  
  const serviceIcons = {
    'virtual-machine': <ServerIcon className="h-6 w-6" />,
    'domain-registration': <GlobeIcon className="h-6 w-6" />,
    'cloud-hosting': <CloudIcon className="h-6 w-6" />,
    'web-hosting': <DatabaseIcon className="h-6 w-6" />
  };
  
  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-zchpc-blue bg-opacity-10 rounded-lg">
            {serviceIcons[service.type] || <ServerIcon className="h-6 w-6" />}
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
            <p className="text-sm text-gray-500 capitalize">
              {service.type.replace('-', ' ')}
            </p>
          </div>
        </div>
        
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[service.status]}`}>
          {service.status}
        </span>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Created: {new Date(service.createdAt).toLocaleDateString()}
        </div>
        
        <div className="flex items-center space-x-4">
          <span className="text-lg font-semibold text-zchpc-blue">
            ${service.monthlyCost}/month
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onManage(service.id)}
          >
            Manage
          </Button>
        </div>
      </div>
    </div>
  );
};
\`\`\`

### 9.5 Responsive Design Implementation

**Breakpoint System:**

The responsive design system ensures optimal experience across all device sizes:

\`\`\`css
/* Breakpoint definitions */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
\`\`\`

**Mobile-First Approach:**

All components are designed mobile-first, with progressive enhancement for larger screens:

\`\`\`typescript
const ResponsiveGrid: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {children}
    </div>
  );
};

const ResponsiveTable: React.FC<{ data: any[]; columns: any[] }> = ({ data, columns }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50">
              {columns.map((column) => (
                <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
\`\`\`

### 9.6 Accessibility Implementation

**Keyboard Navigation:**

All interactive elements support keyboard navigation:

\`\`\`typescript
const AccessibleButton: React.FC<ButtonProps> = (props) => {
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      props.onClick?.();
    }
  };
  
  return (
    <button
      {...props}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-disabled={props.disabled}
    >
      {props.children}
    </button>
  );
};
\`\`\`

**Screen Reader Support:**

ARIA attributes provide context for assistive technologies:

\`\`\`typescript
const StatusIndicator: React.FC<{ status: string; label: string }> = ({ status, label }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`${label} status: ${status}`}
      className={`status-indicator status-${status}`}
    >
      <span aria-hidden="true">{status}</span>
      <span className="sr-only">{label} status is {status}</span>
    </div>
  );
};
\`\`\`

**Focus Management:**

Proper focus management ensures smooth keyboard navigation:

\`\`\`typescript
const Modal: React.FC<{ isOpen: boolean; onClose: () => void; children: React.ReactNode }> = ({
  isOpen,
  onClose,
  children
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      modalRef.current?.focus();
    } else {
      previousFocusRef.current?.focus();
    }
  }, [isOpen]);
  
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      onClose();
    }
  };
  
  if (!isOpen) return null;
  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      role="dialog"
      aria-modal="true"
      onKeyDown={handleKeyDown}
    >
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6"
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  );
};
\`\`\`

---

## 10. Implementation Details

### 10.1 Development Methodology

The ZCHPC Self-Service System implementation follows an agile development methodology with emphasis on iterative delivery, continuous integration, and user feedback incorporation. The development process is structured to ensure high code quality, maintainability, and scalability while meeting project timelines and requirements.

**Agile Framework Implementation:**

*Sprint Planning and Execution:*
Development is organized into two-week sprints with clearly defined goals and deliverables. Each sprint begins with planning sessions involving stakeholders, developers, and designers to prioritize features and estimate effort requirements.

*Daily Standups and Communication:*
Daily standup meetings ensure team alignment and early identification of blockers or dependencies. Communication channels include Slack for real-time coordination and Jira for task tracking and project management.

*Sprint Reviews and Retrospectives:*
Each sprint concludes with a review session demonstrating completed features to stakeholders, followed by a retrospective to identify process improvements and lessons learned.

**Code Quality Standards:**

*Coding Conventions:*
\`\`\`typescript
// TypeScript/JavaScript coding standards
interface ServiceConfiguration {
  // Use descriptive interface names with PascalCase
  serviceType: ServiceType;
  name: string;
  specifications: ServiceSpecifications;
  billing: BillingConfiguration;
}

// Function naming with camelCase and descriptive names
const createVirtualMachine = async (
  configuration: VirtualMachineConfig
): Promise<VirtualMachine> => {
  // Validate input parameters
  validateVMConfiguration(configuration);
  
  try {
    // Implementation with proper error handling
    const vm = await provisionVirtualMachine(configuration);
    await updateServiceDatabase(vm);
    await sendProvisioningNotification(vm.customerId, vm.id);
    
    return vm;
  } catch (error) {
    // Comprehensive error logging
    logger.error('VM creation failed', {
      configuration,
      error: error.message,
      stack: error.stack
    });
    
    throw new ServiceProvisioningError(
      'Failed to create virtual machine',
      error
    );
  }
};
\`\`\`

*Code Review Process:*
All code changes require peer review through pull requests before merging to the main branch. Reviews focus on:
- Code correctness and logic validation
- Adherence to coding standards and conventions
- Security considerations and vulnerability assessment
- Performance implications and optimization opportunities
- Test coverage and quality validation

### 10.2 Frontend Implementation

**React Component Architecture:**

The frontend implementation utilizes a hierarchical component structure with clear separation of concerns:

*Container Components:*
\`\`\`typescript
// Customer dashboard container component
const CustomerDashboardContainer: React.FC = () => {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Custom hooks for data management
  const { data: customerData, error: customerError } = useCustomer();
  const { data: servicesData, error: servicesError } = useServices();
  
  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        
        // Parallel data loading for performance
        const [customerResult, servicesResult] = await Promise.all([
          fetchCustomerProfile(),
          fetchCustomerServices()
        ]);
        
        setCustomer(customerResult);
        setServices(servicesResult);
      } catch (err) {
        setError('Failed to load dashboard data');
        logger.error('Dashboard data loading failed', err);
      } finally {
        setLoading(false);
      }
    };
    
    loadDashboardData();
  }, []);
  
  // Error boundary handling
  if (error) {
    return <ErrorBoundary error={error} onRetry={() => window.location.reload()} />;
  }
  
  // Loading state management
  if (loading) {
    return <DashboardSkeleton />;
  }
  
  return (
    <DashboardLayout>
      <DashboardHeader customer={customer} />
      <ServiceOverview services={services} />
      <BillingOverview customerId={customer?.id} />
      <RecentActivity customerId={customer?.id} />
    </DashboardLayout>
  );
};
\`\`\`

*Presentation Components:*
\`\`\`typescript
// Service overview presentation component
interface ServiceOverviewProps {
  services: Service[];
  onServiceSelect?: (serviceId: string) => void;
  onCreateService?: () => void;
}

const ServiceOverview: React.FC<ServiceOverviewProps> = ({
  services,
  onServiceSelect,
  onCreateService
}) => {
  const activeServices = services.filter(s => s.status === 'active');
  const pendingServices = services.filter(s => s.status === 'pending');
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Your Services</h2>
        <Button
          variant="primary"
          onClick={onCreateService}
          icon={<PlusIcon className="h-4 w-4" />}
        >
          Add Service
        </Button>
      </div>
      
      {/* Service statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Active Services"
          value={activeServices.length}
          icon={<CheckCircleIcon className="h-6 w-6 text-green-500" />}
        />
        <StatCard
          title="Pending Services"
          value={pendingServices.length}
          icon={<ClockIcon className="h-6 w-6 text-yellow-500" />}
        />
        <StatCard
          title="Monthly Cost"
          value={`$${services.reduce((sum, s) => sum + s.monthlyCost, 0).toFixed(2)}`}
          icon={<CurrencyDollarIcon className="h-6 w-6 text-blue-500" />}
        />
      </div>
      
      {/* Service grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={() => onServiceSelect?.(service.id)}
          />
        ))}
      </div>
      
      {services.length === 0 && (
        <EmptyState
          title="No services yet"
          description="Get started by creating your first service"
          action={
            <Button variant="primary" onClick={onCreateService}>
              Create Service
            </Button>
          }
        />
      )}
    </div>
  );
};
\`\`\`

**State Management:**

*Custom Hooks for Data Management:*
\`\`\`typescript
// Custom hook for customer data management
const useCustomer = () => {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const fetchCustomer = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await api.get('/api/customer/profile');
      setCustomer(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch customer data');
    } finally {
      setLoading(false);
    }
  }, []);
  
  const updateCustomer = useCallback(async (updates: Partial<Customer>) => {
    try {
      const response = await api.patch('/api/customer/profile', updates);
      setCustomer(response.data);
      return response.data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update customer');
    }
  }, []);
  
  useEffect(() => {
    fetchCustomer();
  }, [fetchCustomer]);
  
  return {
    customer,
    loading,
    error,
    refetch: fetchCustomer,
    update: updateCustomer
  };
};

// Custom hook for service management
const useServices = (customerId?: string) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const fetchServices = useCallback(async () => {
    if (!customerId) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await api.get(`/api/services?customerId=${customerId}`);
      setServices(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch services');
    } finally {
      setLoading(false);
    }
  }, [customerId]);
  
  const createService = useCallback(async (serviceData: CreateServiceRequest) => {
    try {
      const response = await api.post('/api/services', serviceData);
      setServices(prev => [...prev, response.data]);
      return response.data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create service');
    }
  }, []);
  
  const updateService = useCallback(async (serviceId: string, updates: Partial<Service>) => {
    try {
      const response = await api.patch(`/api/services/${serviceId}`, updates);
      setServices(prev => prev.map(s => s.id === serviceId ? response.data : s));
      return response.data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update service');
    }
  }, []);
  
  useEffect(() => {
    fetchServices();
  }, [fetchServices]);
  
  return {
    services,
    loading,
    error,
    refetch: fetchServices,
    create: createService,
    update: updateService
  };
};
\`\`\`

### 10.3 Backend Implementation

**API Route Structure:**

The backend API follows RESTful conventions with clear resource organization:

\`\`\`typescript
// Customer management API routes
// /api/customers/profile - GET, PATCH
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Authentication middleware
  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.id) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  try {
    switch (req.method) {
      case 'GET':
        return await handleGetProfile(req, res, session.user.id);
      case 'PATCH':
        return await handleUpdateProfile(req, res, session.user.id);
      default:
        return res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    logger.error('Customer profile API error', {
      method: req.method,
      userId: session.user.id,
      error: error.message
    });
    
    return res.status(500).json({ 
      error: 'Internal server error',
      requestId: generateRequestId()
    });
  }
}

// Profile retrieval handler
const handleGetProfile = async (
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string
) => {
  const customer = await db.customer.findUnique({
    where: { id: userId },
    include: {
      profile: true,
      services: {
        where: { status: { not: 'terminated' } },
        orderBy: { createdAt: 'desc' }
      }
    }
  });
  
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  // Transform data for API response
  const responseData = {
    id: customer.id,
    email: customer.email,
    firstName: customer.firstName,
    lastName: customer.lastName,
    accountType: customer.accountType,
    status: customer.status,
    balance: customer.balance,
    createdAt: customer.createdAt,
    profile: customer.profile,
    serviceCount: customer.services.length
  };
  
  return res.status(200).json(responseData);
};

// Profile update handler
const handleUpdateProfile = async (
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string
) => {
  // Input validation
  const validationResult = updateProfileSchema.safeParse(req.body);
  if (!validationResult.success) {
    return res.status(400).json({
      error: 'Validation failed',
      details: validationResult.error.issues
    });
  }
  
  const updates = validationResult.data;
  
  // Update customer profile
  const updatedCustomer = await db.customer.update({
    where: { id: userId },
    data: updates,
    include: { profile: true }
  });
  
  // Audit log entry
  await createAuditLog({
    userId,
    action: 'UPDATE_PROFILE',
    resourceType: 'customer',
    resourceId: userId,
    changes: updates
  });
  
  return res.status(200).json(updatedCustomer);
};
\`\`\`

**Service Management Implementation:**

\`\`\`typescript
// Service provisioning system
class ServiceProvisioningService {
  private readonly logger = new Logger('ServiceProvisioning');
  private readonly eventEmitter = new EventEmitter();
  
  async provisionService(
    customerId: string,
    serviceRequest: ServiceProvisioningRequest
  ): Promise<Service> {
    const provisioningId = generateProvisioningId();
    
    try {
      // Validate customer and request
      await this.validateProvisioningRequest(customerId, serviceRequest);
      
      // Create service record
      const service = await this.createServiceRecord(customerId, serviceRequest);
      
      // Emit provisioning started event
      this.eventEmitter.emit('provisioning:started', {
        serviceId: service.id,
        customerId,
        provisioningId
      });
      
      // Provision based on service type
      const provisionedService = await this.provisionByType(service, serviceRequest);
      
      // Update service status
      await this.updateServiceStatus(service.id, 'active');
      
      // Send notification
      await this.sendProvisioningNotification(customerId, provisionedService);
      
      // Emit provisioning completed event
      this.eventEmitter.emit('provisioning:completed', {
        serviceId: service.id,
        customerId,
        provisioningId
      });
      
      return provisionedService;
      
    } catch (error) {
      this.logger.error('Service provisioning failed', {
        customerId,
        serviceRequest,
        provisioningId,
        error: error.message
      });
      
      // Emit provisioning failed event
      this.eventEmitter.emit('provisioning:failed', {
        customerId,
        provisioningId,
        error: error.message
      });
      
      throw new ServiceProvisioningError(
        'Failed to provision service',
        error,
        provisioningId
      );
    }
  }
  
  private async provisionByType(
    service: Service,
    request: ServiceProvisioningRequest
  ): Promise<Service> {
    switch (service.serviceType) {
      case 'virtual-machine':
        return await this.provisionVirtualMachine(service, request);
      case 'domain-registration':
        return await this.provisionDomain(service, request);
      case 'cloud-hosting':
        return await this.provisionCloudHosting(service, request);
      case 'web-hosting':
        return await this.provisionWebHosting(service, request);
      default:
        throw new Error(`Unsupported service type: ${service.serviceType}`);
    }
  }
  
  private async provisionVirtualMachine(
    service: Service,
    request: ServiceProvisioningRequest
  ): Promise<Service> {
    const vmConfig = request.configuration as VirtualMachineConfiguration;
    
    // Validate VM configuration
    this.validateVMConfiguration(vmConfig);
    
    // Provision VM through infrastructure API
    const vmInstance = await this.infrastructureService.createVirtualMachine({
      cpuCores: vmConfig.cpu,
      memoryGB: vmConfig.memory,
      storageGB: vmConfig.storage,
      operatingSystem: vmConfig.os,
      networkConfig: vmConfig.network || 'default'
    });
    
    // Update service configuration with VM details
    await this.updateServiceConfiguration(service.id, {
      vmInstanceId: vmInstance.id,
      ipAddress: vmInstance.publicIP,
      privateIP: vmInstance.privateIP,
      accessCredentials: vmInstance.credentials
    });
    
    return service;
  }
  
  private async validateProvisioningRequest(
    customerId: string,
    request: ServiceProvisioningRequest
  ): Promise<void> {
    // Check customer status
    const customer = await db.customer.findUnique({
      where: { id: customerId }
    });
    
    if (!customer || customer.status !== 'active') {
      throw new Error('Customer account is not active');
    }
    
    // Check account balance for paid services
    if (request.monthlyCost > 0 && customer.balance < request.setupCost) {
      throw new Error('Insufficient account balance');
    }
    
    // Validate service-specific requirements
    await this.validateServiceRequirements(request);
  }
}
\`\`\`

### 10.4 Database Integration

**Database Connection Management:**

\`\`\`typescript
// Database connection pool configuration
import { Pool } from 'pg';

class DatabaseManager {
  private static instance: DatabaseManager;
  private pool: Pool;
  
  private constructor() {
    this.pool = new Pool({
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432'),
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
      max: 20, // Maximum number of connections
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
    
    // Connection event handlers
    this.pool.on('connect', (client) => {
      logger.debug('Database connection established', {
        processId: client.processID
      });
    });
    
    this.pool.on('error', (err) => {
      logger.error('Database connection error', err);
    });
  }
  
  static getInstance(): DatabaseManager {
    if (!DatabaseManager.instance) {
      DatabaseManager.instance = new DatabaseManager();
    }
    return DatabaseManager.instance;
  }
  
  async query<T = any>(text: string, params?: any[]): Promise<T[]> {
    const start = Date.now();
    const client = await this.pool.connect();
    
    try {
      const result = await client.query(text, params);
      const duration = Date.now() - start;
      
      logger.debug('Database query executed', {
        query: text,
        duration,
        rowCount: result.rowCount
      });
      
      return result.rows;
    } catch (error) {
      logger.error('Database query failed', {
        query: text,
        params,
        error: error.message
      });
      throw error;
    } finally {
      client.release();
    }
  }
  
  async transaction<T>(callback: (client: any) => Promise<T>): Promise<T> {
    const client = await this.pool.connect();
    
    try {
      await client.query('BEGIN');
      const result = await callback(client);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}
\`\`\`

**Data Access Layer:**

\`\`\`typescript
// Customer data access object
class CustomerDAO {
  private db = DatabaseManager.getInstance();
  
  async findById(id: string): Promise<Customer | null> {
    const query = `
      SELECT 
        c.*,
        cp.avatar_url,
        cp.timezone,
        cp.language_preference,
        cp.notification_preferences
      FROM customers c
      LEFT JOIN customer_profiles cp ON c.id = cp.customer_id
      WHERE c.id = $1
    `;
    
    const results = await this.db.query<CustomerRow>(query, [id]);
    return results.length > 0 ? this.mapToCustomer(results[0]) : null;
  }
  
  async create(customerData: CreateCustomerRequest): Promise<Customer> {
    return await this.db.transaction(async (client) => {
      // Insert customer record
      const customerQuery = `
        INSERT INTO customers (
          email, password_hash, first_name, last_name,
          account_type, terms_accepted, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, NOW())
        RETURNING *
      `;
      
      const customerResult = await client.query(customerQuery, [
        customerData.email,
        customerData.passwordHash,
        customerData.firstName,
        customerData.lastName,
        customerData.accountType,
        customerData.termsAccepted
      ]);
      
      const customer = customerResult.rows[0];
      
      // Create customer profile
      const profileQuery = `
        INSERT INTO customer_profiles (
          customer_id, timezone, language_preference, created_at
        ) VALUES ($1, $2, $3, NOW())
      `;
      
      await client.query(profileQuery, [
        customer.id,
        customerData.timezone || 'UTC',
        customerData.languagePreference || 'en'
      ]);
      
      return this.mapToCustomer(customer);
    });
  }
  
  async update(id: string, updates: Partial<Customer>): Promise<Customer> {
    const setClause = Object.keys(updates)
      .map((key, index) => `${this.camelToSnake(key)} = $${index + 2}`)
      .join(', ');
    
    const query = `
      UPDATE customers 
      SET ${setClause}, updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `;
    
    const values = [id, ...Object.values(updates)];
    const results = await this.db.query<CustomerRow>(query, values);
    
    if (results.length === 0) {
      throw new Error('Customer not found');
    }
    
    return this.mapToCustomer(results[0]);
  }
  
  private mapToCustomer(row: CustomerRow): Customer {
    return {
      id: row.id,
      email: row.email,
      firstName: row.first_name,
      lastName: row.last_name,
      accountType: row.account_type,
      status: row.status,
      balance: parseFloat(row.balance),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      profile: {
        avatarUrl: row.avatar_url,
        timezone: row.timezone,
        languagePreference: row.language_preference,
        notificationPreferences: row.notification_preferences
      }
    };
  }
  
  private camelToSnake(str: string): string {
    return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
  }
}
\`\`\`

### 10.5 Error Handling and Logging

**Comprehensive Error Handling:**

\`\`\`typescript
// Custom error classes for different error types
class ApplicationError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  
  constructor(
    message: string,
    code: string,
    statusCode: number = 500,
    isOperational: boolean = true
  ) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends ApplicationError {
  constructor(message: string, details?: any) {
    super(message, 'VALIDATION_ERROR', 400);
    this.details = details;
  }
}

class ServiceProvisioningError extends ApplicationError {
  constructor(message: string, originalError?: Error, provisioningId?: string) {
    super(message, 'PROVISIONING_ERROR', 500);
    this.originalError = originalError;
    this.provisioningId = provisioningId;
  }
}

// Global error handler middleware
const errorHandler = (
  error: Error,
  req: NextApiRequest,
  res: NextApiResponse,
  next: NextFunction
) => {
  // Log error details
  logger.error('API Error', {
    error: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    userAgent: req.headers['user-agent'],
    ip: req.ip
  });
  
  // Handle known application errors
  if (error instanceof ApplicationError) {
    return res.status(error.statusCode).json({
      error: error.message,
      code: error.code,
      ...(error.details && { details: error.details })
    });
  }
  
  // Handle validation errors
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation failed',
      code: 'VALIDATION_ERROR',
      details: error.details
    });
  }
  
  // Handle database errors
  if (error.code === '23505') { // PostgreSQL unique violation
    return res.status(409).json({
      error: 'Resource already exists',
      code: 'DUPLICATE_RESOURCE'
    });
  }
  
  // Default error response
  return res.status(500).json({
    error: 'Internal server error',
    code: 'INTERNAL_ERROR',
    requestId: generateRequestId()
  });
};
\`\`\`

**Structured Logging System:**

\`\`\`typescript
// Winston logger configuration
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: {
    service: 'zchpc-self-service',
    environment: process.env.NODE_ENV
  },
  transports: [
    // Console transport for development
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    
    // File transport for production
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error'
    }),
    
    new winston.transports.File({
      filename: 'logs/combined.log'
    })
  ]
});

// Structured logging helper
class Logger {
  private context: string;
  
  constructor(context: string) {
    this.context = context;
  }
  
  info(message: string, meta?: any) {
    logger.info(message, { context: this.context, ...meta });
  }
  
  error(message: string, error?: Error | any) {
    logger.error(message, {
      context: this.context,
      error: error instanceof Error ? {
        message: error.message,
        stack: error.stack,
        name: error.name
      } : error
    });
  }
  
  warn(message: string, meta?: any) {
    logger.warn(message, { context: this.context, ...meta });
  }
  
  debug(message: string, meta?: any) {
    logger.debug(message, { context: this.context, ...meta });
  }
}

// Usage example
const serviceLogger = new Logger('ServiceProvisioning');
serviceLogger.info('VM provisioning started', {
  customerId: 'customer-123',
  serviceType: 'virtual-machine',
  configuration: vmConfig
});
\`\`\`

---

## 11. Security Framework

### 11.1 Security Architecture Overview

The ZCHPC Self-Service System implements a comprehensive, multi-layered security framework designed to protect customer data, system resources, and business operations. The security architecture follows industry best practices and compliance requirements while maintaining usability and performance.

**Defense in Depth Strategy:**

The security implementation employs multiple layers of protection, ensuring that if one security control fails, additional layers provide continued protection:

*Network Security Layer:*
- Web Application Firewall (WAF) filtering malicious requests
- DDoS protection with rate limiting and traffic analysis
- Network segmentation isolating different system components
- Intrusion Detection and Prevention Systems (IDS/IPS)

*Application Security Layer:*
- Input validation and sanitization for all user inputs
- Authentication and authorization controls
- Session management and token security
- Secure coding practices and vulnerability prevention

*Data Security Layer:*
- Encryption at rest and in transit
- Database access controls and query protection
- Data classification and handling procedures
- Backup security and recovery protection

*Infrastructure Security Layer:*
- Server hardening and configuration management
- Container security and image scanning
- Monitoring and logging for security events
- Incident response and forensic capabilities

### 11.2 Authentication and Authorization

**Multi-Factor Authentication Implementation:**

\`\`\`typescript
// Authentication service with MFA support
class AuthenticationService {
  private readonly logger = new Logger('Authentication');
  private readonly tokenService = new TokenService();
  private readonly mfaService = new MFAService();
  
  async authenticateUser(
    email: string,
    password: string,
    mfaToken?: string
  ): Promise<AuthenticationResult> {
    try {
      // Rate limiting check
      await this.checkRateLimit(email);
      
      // Validate credentials
      const user = await this.validateCredentials(email, password);
      if (!user) {
        await this.logFailedAttempt(email, 'invalid_credentials');
        throw new AuthenticationError('Invalid credentials');
      }
      
      // Check if MFA is required
      if (user.mfaEnabled) {
        if (!mfaToken) {
          return {
            success: false,
            requiresMFA: true,
            tempToken: await this.generateTempToken(user.id)
          };
        }
        
        // Validate MFA token
        const mfaValid = await this.mfaService.validateToken(user.id, mfaToken);
        if (!mfaValid) {
          await this.logFailedAttempt(email, 'invalid_mfa');
          throw new AuthenticationError('Invalid MFA token');
        }
      }
      
      // Generate session tokens
      const accessToken = await this.tokenService.generateAccessToken(user);
      const refreshToken = await this.tokenService.generateRefreshToken(user);
      
      // Update last login
      await this.updateLastLogin(user.id);
      
      // Log successful authentication
      this.logger.info('User authenticated successfully', {
        userId: user.id,
        email: user.email,
        mfaUsed: user.mfaEnabled
      });
      
      return {
        success: true,
        user: this.sanitizeUser(user),
        accessToken,
        refreshToken,
        expiresIn: 3600 // 1 hour
      };
      
    } catch (error) {
      this.logger.error('Authentication failed', {
        email,
        error: error.message
      });
      throw error;
    }
  }
  
  private async validateCredentials(
    email: string,
    password: string
  ): Promise<User | null> {
    const user = await db.user.findUnique({
      where: { email: email.toLowerCase() }
    });
    
    if (!user || user.status !== 'active') {
      return null;
    }
    
    // Verify password using bcrypt
    const passwordValid = await bcrypt.compare(password, user.passwordHash);
    return passwordValid ? user : null;
  }
  
  private async checkRateLimit(email: string): Promise<void> {
    const key = `auth_attempts:${email}`;
    const attempts = await redis.get(key);
    
    if (attempts && parseInt(attempts) >= 5) {
      const ttl = await redis.ttl(key);
      throw new AuthenticationError(
        `Too many failed attempts. Try again in ${ttl} seconds.`
      );
    }
  }
  
  private async logFailedAttempt(email: string, reason: string): Promise<void> {
    const key = `auth_attempts:${email}`;
    await redis.incr(key);
    await redis.expire(key, 900); // 15 minutes
    
    this.logger.warn('Authentication attempt failed', {
      email,
      reason,
      timestamp: new Date().toISOString()
    });
  }
}
\`\`\`

**Role-Based Access Control (RBAC):**

\`\`\`typescript
// Permission system implementation
interface Permission {
  resource: string;
  action: string;
  conditions?: Record<string, any>;
}

interface Role {
  id: string;
  name: string;
  permissions: Permission[];
  inherits?: string[]; // Role inheritance
}

class AuthorizationService {
  private readonly logger = new Logger('Authorization');
  private roleCache = new Map<string, Role>();
  
  async checkPermission(
    userId: string,
    resource: string,
    action: string,
    context?: Record<string, any>
  ): Promise<boolean> {
    try {
      // Get user roles
      const userRoles = await this.getUserRoles(userId);
      
      // Check each role for the required permission
      for (const role of userRoles) {
        const hasPermission = await this.roleHasPermission(
          role,
          resource,
          action,
          context
        );
        
        if (hasPermission) {
          this.logger.debug('Permission granted', {
            userId,
            resource,
            action,
            role: role.name
          });
          return true;
        }
      }
      
      this.logger.warn('Permission denied', {
        userId,
        resource,
        action,
        roles: userRoles.map(r => r.name)
      });
      
      return false;
      
    } catch (error) {
      this.logger.error('Permission check failed', {
        userId,
        resource,
        action,
        error: error.message
      });
      return false;
    }
  }
  
  private async roleHasPermission(
    role: Role,
    resource: string,
    action: string,
    context?: Record<string, any>
  ): Promise<boolean> {
    // Check direct permissions
    for (const permission of role.permissions) {
      if (this.matchesPermission(permission, resource, action, context)) {
        return true;
      }
    }
    
    // Check inherited roles
    if (role.inherits) {
      for (const inheritedRoleId of role.inherits) {
        const inheritedRole = await this.getRole(inheritedRoleId);
        if (inheritedRole && await this.roleHasPermission(inheritedRole, resource, action, context)) {
          return true;
        }
      }
    }
    
    return false;
  }
  
  private matchesPermission(
    permission: Permission,
    resource: string,
    action: string,
    context?: Record<string, any>
  ): boolean {
    // Check resource match (supports wildcards)
    if (!this.matchesPattern(permission.resource, resource)) {
      return false;
    }
    
    // Check action match (supports wildcards)
    if (!this.matchesPattern(permission.action, action)) {
      return false;
    }
    
    // Check conditions if present
    if (permission.conditions && context) {
      return this.evaluateConditions(permission.conditions, context);
    }
    
    return true;
  }
  
  private matchesPattern(pattern: string, value: string): boolean {
    if (pattern === '*') return true;
    if (pattern === value) return true;
    
    // Support for wildcard patterns like "services.*"
    if (pattern.endsWith('*')) {
      const prefix = pattern.slice(0, -1);
      return value.startsWith(prefix);
    }
    
    return false;
  }
  
  private evaluateConditions(
    conditions: Record<string, any>,
    context: Record<string, any>
  ): boolean {
    for (const [key, expectedValue] of Object.entries(conditions)) {
      const actualValue = context[key];
      
      if (Array.isArray(expectedValue)) {
        if (!expectedValue.includes(actualValue)) {
          return false;
        }
      } else if (actualValue !== expectedValue) {
        return false;
      }
    }
    
    return true;
  }
}

// Authorization middleware for API routes
const requirePermission = (resource: string, action: string) => {
  return async (req: NextApiRequest, res: NextApiResponse, next: NextFunction) => {
    const session = await getServerSession(req, res, authOptions);
    
    if (!session?.user?.id) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    
    const authService = new AuthorizationService();
    const hasPermission = await authService.checkPermission(
      session.user.id,
      resource,
      action,
      {
        customerId: req.query.customerId,
        serviceId: req.query.serviceId,
        // Add other contextual information
      }
    );
    
    if (!hasPermission) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// Usage example
export default requirePermission('services', 'create')(async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Handler implementation
});
\`\`\`

### 11.3 Data Protection and Encryption

**Encryption at Rest:**

\`\`\`typescript
// Data encryption service
class EncryptionService {
  private readonly algorithm = 'aes-256-gcm';
  private readonly keyDerivationIterations = 100000;
  
  async encryptSensitiveData(
    data: string,
    keyId: string = 'default'
  ): Promise<EncryptedData> {
    try {
      // Get encryption key
      const key = await this.getEncryptionKey(keyId);
      
      // Generate random IV
      const iv = crypto.randomBytes(16);
      
      // Create cipher
      const cipher = crypto.createCipher(this.algorithm, key);
      cipher.setAAD(Buffer.from(keyId));
      
      // Encrypt data
      let encrypted = cipher.update(data, 'utf8', 'hex');
      encrypted += cipher.final('hex');
      
      // Get authentication tag
      const authTag = cipher.getAuthTag();
      
      return {
        encryptedData: encrypted,
        iv: iv.toString('hex'),
        authTag: authTag.toString('hex'),
        keyId,
        algorithm: this.algorithm
      };
      
    } catch (error) {
      throw new EncryptionError('Failed to encrypt data', error);
    }
  }
  
  async decryptSensitiveData(
    encryptedData: EncryptedData
  ): Promise<string> {
    try {
      // Get decryption key
      const key = await this.getEncryptionKey(encryptedData.keyId);
      
      // Create decipher
      const decipher = crypto.createDecipher(encryptedData.algorithm, key);
      decipher.setAAD(Buffer.from(encryptedData.keyId));
      decipher.setAuthTag(Buffer.from(encryptedData.authTag, 'hex'));
      
      // Decrypt data
      let decrypted = decipher.update(encryptedData.encryptedData, 'hex', 'utf8');
      decrypted += decipher.final('utf8');
      
      return decrypted;
      
    } catch (error) {
      throw new EncryptionError('Failed to decrypt data', error);
    }
  }
  
  private async getEncryptionKey(keyId: string): Promise<Buffer> {
    // In production, this would retrieve keys from a secure key management service
    const masterKey = process.env.MASTER_ENCRYPTION_KEY;
    if (!masterKey) {
      throw new Error('Master encryption key not configured');
    }
    
    // Derive key using PBKDF2
    return crypto.pbkdf2Sync(
      masterKey,
      keyId,
      this.keyDerivationIterations,
      32,
      'sha256'
    );
  }
}

// Database field encryption
class SecureFieldHandler {
  private encryptionService = new EncryptionService();
  
  async encryptField(value: string, fieldName: string): Promise<string> {
    const encrypted = await this.encryptionService.encryptSensitiveData(
      value,
      `field:${fieldName}`
    );
    return JSON.stringify(encrypted);
  }
  
  async decryptField(encryptedValue: string): Promise<string> {
    const encryptedData = JSON.parse(encryptedValue);
    return await this.encryptionService.decryptSensitiveData(encryptedData);
  }
}
\`\`\`

**Transport Layer Security:**

\`\`\`typescript
// TLS configuration for secure communications
const tlsConfig = {
  // Minimum TLS version
  minVersion: 'TLSv1.3',
  
  // Cipher suites (ordered by preference)
  ciphers: [
    'TLS_AES_256_GCM_SHA384',
    'TLS_CHACHA20_POLY1305_SHA256',
    'TLS_AES_128_GCM_SHA256',
    'ECDHE-RSA-AES256-GCM-SHA384',
    'ECDHE-RSA-AES128-GCM-SHA256'
  ].join(':'),
  
  // Security headers
  securityHeaders: {
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': `
      default-src 'self';
      script-src 'self' 'unsafe-inline' 'unsafe-eval';
      style-src 'self' 'unsafe-inline';
      img-src 'self' data: https:;
      font-src 'self';
      connect-src 'self';
      frame-ancestors 'none';
    `.replace(/\s+/g, ' ').trim()
  }
};

// Security middleware implementation
const securityMiddleware = (req: NextApiRequest, res: NextApiResponse, next: NextFunction) => {
  // Apply security headers
  Object.entries(tlsConfig.securityHeaders).forEach(([header, value]) => {
    res.setHeader(header, value);
  });
  
  // HTTPS redirect in production
  if (process.env.NODE_ENV === 'production' && req.headers['x-forwarded-proto'] !== 'https') {
    return res.redirect(301, `https://${req.headers.host}${req.url}`);
  }
  
  next();
};
\`\`\`

### 11.4 Input Validation and Sanitization

**Comprehensive Input Validation:**

\`\`\`typescript
// Input validation schemas using Zod
import { z } from 'zod';

// Customer registration validation
const customerRegistrationSchema = z.object({
  firstName: z.string()
    .min(1, 'First name is required')
    .max(100, 'First name too long')
    .regex(/^[a-zA-Z\s'-]+$/, 'Invalid characters in first name'),
  
  lastName: z.string()
    .min(1, 'Last name is required')
    .max(100, 'Last name too long')
    .regex(/^[a-zA-Z\s'-]+$/, 'Invalid characters in last name'),
  
  email: z.string()
    .email('Invalid email format')
    .max(255, 'Email too long')
    .transform(email => email.toLowerCase()),
  
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password too long')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
           'Password must contain uppercase, lowercase, number, and special character'),
  
  accountType: z.enum(['individual', 'business']),
  
  companyName: z.string()
    .max(255, 'Company name too long')
    .optional()
    .transform(name => name?.trim()),
  
  phone: z.string()
    .regex(/^\+?[\d\s\-$$$$]+$/, 'Invalid phone number format')
    .optional(),
  
  termsAccepted: z.boolean()
    .refine(val => val === true, 'Terms must be accepted')
});

// Service creation validation
const serviceCreationSchema = z.object({
  serviceType: z.enum(['virtual-machine', 'domain-registration', 'cloud-hosting', 'web-hosting']),
  
  serviceName: z.string()
    .min(1, 'Service name is required')
    .max(255, 'Service name too long')
    .regex(/^[a-zA-Z0-9\s\-_\.]+$/, 'Invalid characters in service name'),
  
  configuration: z.object({
    // Virtual machine specific validation
    cpu: z.number()
      .int('CPU cores must be an integer')
      .min(1, 'Minimum 1 CPU core')
      .max(32, 'Maximum 32 CPU cores')
      .optional(),
    
    memory: z.number()
      .int('Memory must be an integer')
      .min(1, 'Minimum 1GB memory')
      .max(128, 'Maximum 128GB memory')
      .optional(),
    
    storage: z.number()
      .int('Storage must be an integer')
      .min(10, 'Minimum 10GB storage')
      .max(2000, 'Maximum 2TB storage')
      .optional(),
    
    operatingSystem: z.enum(['ubuntu', 'centos', 'windows'])
      .optional(),
    
    // Domain specific validation
    domainName: z.string()
      .regex(/^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/, 'Invalid domain format')
      .optional()
  }).optional(),
  
  paymentMethod: z.enum(['credit-card', 'paypal', 'bank-transfer'])
});

// Input sanitization service
class InputSanitizer {
  static sanitizeString(input: string): string {
    return input
      .trim()
      .replace(/[<>]/g, '') // Remove potential HTML tags
      .replace(/javascript:/gi, '') // Remove javascript: protocols
      .replace(/on\w+=/gi, ''); // Remove event handlers
  }
  
  static sanitizeHtml(input: string): string {
    // Use DOMPurify or similar library for HTML sanitization
    return DOMPurify.sanitize(input, {
      ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br'],
      ALLOWED_ATTR: []
    });
  }
  
  static sanitizeFilename(filename: string): string {
    return filename
      .replace(/[^a-zA-Z0-9\-_\.]/g, '_')
      .replace(/_{2,}/g, '_')
      .substring(0, 255);
  }
}

// Validation middleware
const validateInput = (schema: z.ZodSchema) => {
  return (req: NextApiRequest, res: NextApiResponse, next: NextFunction) => {
    try {
      const validatedData = schema.parse(req.body);
      req.body = validatedData;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: 'Validation failed',
          details: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        });
      }
      
      return res.status(400).json({
        error: 'Invalid input data'
      });
    }
  };
};
\`\`\`

### 11.5 Security Monitoring and Incident Response

**Security Event Monitoring:**

\`\`\`typescript
// Security monitoring service
class SecurityMonitoringService {
  private readonly logger = new Logger('SecurityMonitoring');
  private readonly alertService = new AlertService();
  
  async logSecurityEvent(event: SecurityEvent): Promise<void> {
    // Store security event
    await db.securityEvent.create({
      data: {
        eventType: event.type,
        severity: event.severity,
        source: event.source,
        userId: event.userId,
        ipAddress: event.ipAddress,
        userAgent: event.userAgent,
        details: event.details,
        timestamp: new Date()
      }
    });
    
    // Check for security patterns
    await this.analyzeSecurityPatterns(event);
    
    // Send alerts for high-severity events
    if (event.severity === 'high' || event.severity === 'critical') {
      await this.alertService.sendSecurityAlert(event);
    }
  }
  
  private async analyzeSecurityPatterns(event: SecurityEvent): Promise<void> {
    // Check for brute force attacks
    if (event.type === 'failed_login') {
      await this.checkBruteForcePattern(event);
    }
    
    // Check for suspicious API usage
    if (event.type === 'api_request') {
      await this.checkSuspiciousApiUsage(event);
    }
    
    // Check for privilege escalation attempts
    if (event.type === 'permission_denied') {
      await this.checkPrivilegeEscalation(event);
    }
  }
  
  private async checkBruteForcePattern(event: SecurityEvent): Promise<void> {
    const recentFailures = await db.securityEvent.count({
      where: {
        eventType: 'failed_login',
        ipAddress: event.ipAddress,
        timestamp: {
          gte: new Date(Date.now() - 15 * 60 * 1000) // Last 15 minutes
        }
      }
    });
    
    if (recentFailures >= 10) {
      await this.logSecurityEvent({
        type: 'brute_force_detected',
        severity: 'high',
        source: 'security_monitor',
        ipAddress: event.ipAddress,
        details: {
          failureCount: recentFailures,
          timeWindow: '15 minutes'
        }
      });
      
      // Implement IP blocking
      await this.blockIpAddress(event.ipAddress, 3600); // Block for 1 hour
    }
  }
  
  private async checkSuspiciousApiUsage(event: SecurityEvent): Promise<void> {
    const recentRequests = await db.securityEvent.count({
      where: {
        eventType: 'api_request',
        userId: event.userId,
        timestamp: {
          gte: new Date(Date.now() - 60 * 1000) // Last minute
        }
      }
    });
    
    if (recentRequests > 100) {
      await this.logSecurityEvent({
        type: 'rate_limit_exceeded',
        severity: 'medium',
        source: 'security_monitor',
        userId: event.userId,
        details: {
          requestCount: recentRequests,
          timeWindow: '1 minute'
        }
      });
    }
  }
  
  async blockIpAddress(ipAddress: string, durationSeconds: number): Promise<void> {
    await redis.setex(`blocked_ip:${ipAddress}`, durationSeconds, '1');
    
    this.logger.warn('IP address blocked', {
      ipAddress,
      duration: durationSeconds,
      reason: 'security_violation'
    });
  }
}

// Security middleware for request monitoring
const securityMonitoringMiddleware = (
  req: NextApiRequest,
  res: NextApiResponse,
  next: NextFunction
) => {
  const securityMonitor = new SecurityMonitoringService();
  
  // Log API request
  securityMonitor.logSecurityEvent({
    type: 'api_request',
    severity: 'low',
    source: 'api',
    userId: req.session?.user?.id,
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
    details: {
      method: req.method,
      url: req.url,
      timestamp: new Date().toISOString()
    }
  });
  
  next();
};
\`\`\`

**Incident Response System:**

\`\`\`typescript
// Incident response service
class IncidentResponseService {
  private readonly logger = new Logger('IncidentResponse');
  private readonly notificationService = new NotificationService();
  
  async createSecurityIncident(
    event: SecurityEvent,
    severity: 'low' | 'medium' | 'high' | 'critical'
  ): Promise<SecurityIncident> {
    const incident = await db.securityIncident.create({
      data: {
        id: generateIncidentId(),
        title: this.generateIncidentTitle(event),
        description: this.generateIncidentDescription(event),
        severity,
        status: 'open',
        assignedTo: await this.getDefaultAssignee(severity),
        createdAt: new Date(),
        events: {
          create: {
            eventId: event.id,
            timestamp: new Date()
          }
        }
      }
    });
    
    // Send notifications based on severity
    await this.sendIncidentNotifications(incident);
    
    // Trigger automated response if applicable
    await this.triggerAutomatedResponse(incident, event);
    
    return incident;
  }
  
  private async triggerAutomatedResponse(
    incident: SecurityIncident,
    event: SecurityEvent
  ): Promise<void> {
    switch (event.type) {
      case 'brute_force_detected':
        await this.handleBruteForceResponse(event);
        break;
      
      case 'malware_detected':
        await this.handleMalwareResponse(event);
        break;
      
      case 'data_breach_suspected':
        await this.handleDataBreachResponse(event);
        break;
      
      default:
        // No automated response for this event type
        break;
    }
  }
  
  private async handleBruteForceResponse(event: SecurityEvent): Promise<void> {
    // Block the attacking IP
    if (event.ipAddress) {
      await this.blockIpAddress(event.ipAddress, 24 * 3600); // 24 hours
    }
    
    // Notify affected users
    if (event.userId) {
      await this.notificationService.sendSecurityAlert(event.userId, {
        type: 'brute_force_attempt',
        message: 'Suspicious login attempts detected on your account',
        recommendedActions: [
          'Change your password immediately',
          'Enable two-factor authentication',
          'Review recent account activity'
        ]
      });
    }
  }
  
  private async handleDataBreachResponse(event: SecurityEvent): Promise<void> {
    // Immediately escalate to critical
    await this.escalateIncident(event.incidentId, 'critical');
    
    // Notify security team
    await this.notificationService.sendEmergencyAlert({
      type: 'data_breach',
      message: 'Potential data breach detected',
      details: event.details,
      requiredActions: [
        'Investigate immediately',
        'Preserve evidence',
        'Notify legal team',
        'Prepare customer communications'
      ]
    });
    
    // Enable enhanced monitoring
    await this.enableEnhancedMonitoring();
  }
}
\`\`\`

### 11.6 Compliance and Audit

**Audit Trail Implementation:**

\`\`\`typescript
// Comprehensive audit logging system
class AuditService {
  private readonly logger = new Logger('Audit');
  
  async logAuditEvent(event: AuditEvent): Promise<void> {
    try {
      // Create audit log entry
      await db.auditLog.create({
        data: {
          id: generateAuditId(),
          userId: event.userId,
          userType: event.userType,
          action: event.action,
          resourceType: event.resourceType,
          resourceId: event.resourceId,
          oldValues: event.oldValues ? JSON.stringify(event.oldValues) : null,
          newValues: event.newValues ? JSON.stringify(event.newValues) : null,
          ipAddress: event.ipAddress,
          userAgent: event.userAgent,
          sessionId: event.sessionId,
          timestamp: new Date(),
          success: event.success,
          errorMessage: event.errorMessage
        }
      });
      
      // Send to external audit system if configured
      if (process.env.EXTERNAL_AUDIT_ENDPOINT) {
        await this.sendToExternalAuditSystem(event);
      }
      
    } catch (error) {
      this.logger.error('Failed to log audit event', {
        event,
        error: error.message
      });
    }
  }
  
  async generateAuditReport(
    startDate: Date,
    endDate: Date,
    filters?: AuditReportFilters
  ): Promise<AuditReport> {
    const whereClause: any = {
      timestamp: {
        gte: startDate,
        lte: endDate
      }
    };
    
    if (filters?.userId) {
      whereClause.userId = filters.userId;
    }
    
    if (filters?.action) {
      whereClause.action = filters.action;
    }
    
    if (filters?.resourceType) {
      whereClause.resourceType = filters.resourceType;
    }
    
    const auditLogs = await db.auditLog.findMany({
      where: whereClause,
      orderBy: { timestamp: 'desc' },
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });
    
    return {
      reportId: generateReportId(),
      generatedAt: new Date(),
      period: { startDate, endDate },
      totalEvents: auditLogs.length,
      events: auditLogs,
      summary: this.generateAuditSummary(auditLogs),
      filters
    };
  }
  
  private generateAuditSummary(auditLogs: AuditLog[]): AuditSummary {
    const actionCounts = auditLogs.reduce((acc, log) => {
      acc[log.action] = (acc[log.action] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const userCounts = auditLogs.reduce((acc, log) => {
      acc[log.userId] = (acc[log.userId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const failedActions = auditLogs.filter(log => !log.success);
    
    return {
      actionBreakdown: actionCounts,
      userActivityBreakdown: userCounts,
      failedActionCount: failedActions.length,
      failedActionPercentage: (failedActions.length / auditLogs.length) * 100,
      mostActiveUsers: Object.entries(userCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 10)
        .map(([userId, count]) => ({ userId, actionCount: count })),
      riskIndicators: this.identifyRiskIndicators(auditLogs)
    };
  }
}

// Audit middleware for automatic logging
const auditMiddleware = (action: string, resourceType: string) => {
  return (req: NextApiRequest, res: NextApiResponse, next: NextFunction) => {
    const auditService = new AuditService();
    const originalSend = res.send;
    
    res.send = function(data) {
      // Log the audit event after response
      setImmediate(() => {
        auditService.logAuditEvent({
          userId: req.session?.user?.id,
          userType: req.session?.user?.type || 'customer',
          action,
          resourceType,
          resourceId: req.query.id as string,
          ipAddress: req.ip,
          userAgent: req.headers['user-agent'],
          sessionId: req.session?.id,
          success: res.statusCode < 400,
          errorMessage: res.statusCode >= 400 ? data : undefined
        });
      });
      
      return originalSend.call(this, data);
    };
    
    next();
  };
};
\`\`\`

**Compliance Monitoring:**

\`\`\`typescript
// Compliance monitoring service
class ComplianceService {
  private readonly logger = new Logger('Compliance');
  
  async performComplianceCheck(): Promise<ComplianceReport> {
    const checks = await Promise.all([
      this.checkDataRetention(),
      this.checkAccessControls(),
      this.checkEncryption(),
      this.checkAuditLogs(),
      this.checkBackupProcedures(),
      this.checkSecurityPolicies()
    ]);
    
    const report: ComplianceReport = {
      reportId: generateReportId(),
      generatedAt: new Date(),
      overallStatus: checks.every(check => check.compliant) ? 'compliant' : 'non-compliant',
      checks,
      recommendations: this.generateRecommendations(checks),
      nextReviewDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    };
    
    // Store compliance report
    await db.complianceReport.create({
      data: {
        reportId: report.reportId,
        status: report.overallStatus,
        reportData: JSON.stringify(report),
        generatedAt: report.generatedAt
      }
    });
    
    return report;
  }
  
  private async checkDataRetention(): Promise<ComplianceCheck> {
    // Check if data retention policies are being followed
    const oldAuditLogs = await db.auditLog.count({
      where: {
        timestamp: {
          lt: new Date(Date.now() - 7 * 365 * 24 * 60 * 60 * 1000) // 7 years
        }
      }
    });
    
    return {
      checkName: 'Data Retention',
      compliant: oldAuditLogs === 0,
      details: `Found ${oldAuditLogs} audit logs older than 7 years`,
      severity: oldAuditLogs > 0 ? 'medium' : 'low',
      remediation: oldAuditLogs > 0 ? 'Archive or delete old audit logs' : null
    };
  }
  
  private async checkEncryption(): Promise<ComplianceCheck> {
    // Check encryption implementation
    const unencryptedSensitiveData = await db.customer.count({
      where: {
        // Check for unencrypted sensitive fields
        passwordHash: {
          not: {
            startsWith: '$2b$' // bcrypt hash prefix
          }
        }
      }
    });
    
    return {
      checkName: 'Data Encryption',
      compliant: unencryptedSensitiveData === 0,
      details: `Found ${unencryptedSensitiveData} records with unencrypted sensitive data`,
      severity: unencryptedSensitiveData > 0 ? 'high' : 'low',
      remediation: unencryptedSensitiveData > 0 ? 'Encrypt all sensitive data fields' : null
    };
  }
}
\`\`\`

---

## 12. Testing Strategy

### 12.1 Testing Framework Overview

The ZCHPC Self-Service System employs a comprehensive testing strategy that ensures code quality, functionality, and reliability across all system components. The testing approach follows the testing pyramid principle, with a strong foundation of unit tests, supported by integration tests, and topped with end-to-end tests for critical user workflows.

**Testing Philosophy:**

*Quality Assurance Integration:* Testing is integrated throughout the development lifecycle, with automated tests running on every code commit and deployment pipeline stage.

*Risk-Based Testing:* Testing efforts are prioritized based on business risk, with critical functionality receiving more comprehensive test coverage.

*Continuous Feedback:* Automated testing provides immediate feedback to developers, enabling rapid identification and resolution of issues.

*Test-Driven Development:* Critical components are developed using test-driven development (TDD) practices, ensuring testability and design quality.

### 12.2 Unit Testing Implementation

**Jest Configuration and Setup:**

\`\`\`typescript
// jest.config.js
module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  testMatch: [
    '<rootDir>/tests/unit/**/*.test.ts',
    '<rootDir>/tests/unit/**/*.test.tsx'
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    'pages/api/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/*.stories.tsx'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@/components/(.*)$': '<rootDir>/src/components/$1',
    '^@/lib/(.*)$': '<rootDir>/src/lib/$1'
  },
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest'
  }
};

// tests/setup.ts
import { jest } from '@jest/globals';
import { TextEncoder, TextDecoder } from 'util';

// Global test setup
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// Mock environment variables
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test_db';
process.env.REDIS_URL = 'redis://localhost:6379/1';

// Mock external services
jest.mock('nodemailer', () => ({
  createTransport: jest.fn(() => ({
    sendMail: jest.fn().mockResolvedValue({ messageId: 'test-message-id' })
  }))
}));

// Database cleanup
afterEach(async () => {
  // Clean up test data after each test
  await cleanupTestDatabase();
});
\`\`\`

**Service Layer Unit Tests:**

\`\`\`typescript
// tests/unit/services/customer.service.test.ts
import { CustomerService } from '@/services/customer.service';
import { DatabaseManager } from '@/lib/database';
import { EncryptionService } from '@/services/encryption.service';

// Mock dependencies
jest.mock('@/lib/database');
jest.mock('@/services/encryption.service');

describe('CustomerService', () => {
  let customerService: CustomerService;
  let mockDb: jest.Mocked<DatabaseManager>;
  let mockEncryption: jest.Mocked<EncryptionService>;

  beforeEach(() => {
    mockDb = new DatabaseManager() as jest.Mocked<DatabaseManager>;
    mockEncryption = new EncryptionService() as jest.Mocked<EncryptionService>;
    customerService = new CustomerService(mockDb, mockEncryption);
  });

  describe('createCustomer', () => {
    it('should create a new customer with valid data', async () => {
      // Arrange
      const customerData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'SecurePass123!',
        accountType: 'individual' as const,
        termsAccepted: true
      };

      const hashedPassword = '$2b$12$hashedpassword';
      const expectedCustomer = {
        id: 'customer-123',
        ...customerData,
        passwordHash: hashedPassword,
        status: 'active',
        balance: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      mockEncryption.hashPassword.mockResolvedValue(hashedPassword);
      mockDb.query.mockResolvedValue([expectedCustomer]);

      // Act
      const result = await customerService.createCustomer(customerData);

      // Assert
      expect(mockEncryption.hashPassword).toHaveBeenCalledWith(customerData.password);
      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO customers'),
        expect.arrayContaining([
          customerData.email.toLowerCase(),
          hashedPassword,
          customerData.firstName,
          customerData.lastName,
          customerData.accountType,
          customerData.termsAccepted
        ])
      );
      expect(result).toEqual(expectedCustomer);
    });

    it('should throw error for duplicate email', async () => {
      // Arrange
      const customerData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'existing@example.com',
        password: 'SecurePass123!',
        accountType: 'individual' as const,
        termsAccepted: true
      };

      const dbError = new Error('duplicate key value violates unique constraint');
      dbError.code = '23505';
      mockDb.query.mockRejectedValue(dbError);

      // Act & Assert
      await expect(customerService.createCustomer(customerData))
        .rejects
        .toThrow('Email address already exists');
    });

    it('should validate required fields', async () => {
      // Arrange
      const invalidCustomerData = {
        firstName: '',
        lastName: 'Doe',
        email: 'invalid-email',
        password: '123',
        accountType: 'individual' as const,
        termsAccepted: false
      };

      // Act & Assert
      await expect(customerService.createCustomer(invalidCustomerData))
        .rejects
        .toThrow('Validation failed');
    });
  });

  describe('authenticateCustomer', () => {
    it('should authenticate customer with valid credentials', async () => {
      // Arrange
      const email = 'john.doe@example.com';
      const password = 'SecurePass123!';
      const hashedPassword = '$2b$12$hashedpassword';
      
      const customerRecord = {
        id: 'customer-123',
        email,
        passwordHash: hashedPassword,
        status: 'active',
        firstName: 'John',
        lastName: 'Doe'
      };

      mockDb.query.mockResolvedValue([customerRecord]);
      mockEncryption.comparePassword.mockResolvedValue(true);

      // Act
      const result = await customerService.authenticateCustomer(email, password);

      // Assert
      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT * FROM customers WHERE email = $1'),
        [email.toLowerCase()]
      );
      expect(mockEncryption.comparePassword).toHaveBeenCalledWith(password, hashedPassword);
      expect(result).toEqual({
        success: true,
        customer: expect.objectContaining({
          id: customerRecord.id,
          email: customerRecord.email
        })
      });
    });

    it('should fail authentication with invalid password', async () => {
      // Arrange
      const email = 'john.doe@example.com';
      const password = 'WrongPassword';
      
      const customerRecord = {
        id: 'customer-123',
        email,
        passwordHash: '$2b$12$hashedpassword',
        status: 'active'
      };

      mockDb.query.mockResolvedValue([customerRecord]);
      mockEncryption.comparePassword.mockResolvedValue(false);

      // Act
      const result = await customerService.authenticateCustomer(email, password);

      // Assert
      expect(result).toEqual({
        success: false,
        error: 'Invalid credentials'
      });
    });

    it('should fail authentication for non-existent customer', async () => {
      // Arrange
      const email = 'nonexistent@example.com';
      const password = 'AnyPassword';

      mockDb.query.mockResolvedValue([]);

      // Act
      const result = await customerService.authenticateCustomer(email, password);

      // Assert
      expect(result).toEqual({
        success: false,
        error: 'Invalid credentials'
      });
    });
  });
});
\`\`\`

**React Component Unit Tests:**

\`\`\`typescript
// tests/unit/components/ServiceCard.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ServiceCard } from '@/components/ServiceCard';
import { Service } from '@/types/service';

const mockService: Service = {
  id: 'service-123',
  name: 'Test VM',
  type: 'virtual-machine',
  status: 'active',
  monthlyCost: 25.00,
  createdAt: '2024-01-01T00:00:00Z'
};

describe('ServiceCard', () => {
  it('should render service information correctly', () => {
    // Arrange
    const mockOnManage = jest.fn();

    // Act
    render(<ServiceCard service={mockService} onManage={mockOnManage} />);

    // Assert
    expect(screen.getByText('Test VM')).toBeInTheDocument();
    expect(screen.getByText('virtual machine')).toBeInTheDocument();
    expect(screen.getByText('active')).toBeInTheDocument();
    expect(screen.getByText('$25.00/month')).toBeInTheDocument();
  });

  it('should call onManage when manage button is clicked', () => {
    // Arrange
    const mockOnManage = jest.fn();
    render(<ServiceCard service={mockService} onManage={mockOnManage} />);

    // Act
    fireEvent.click(screen.getByText('Manage'));

    // Assert
    expect(mockOnManage).toHaveBeenCalledWith('service-123');
  });

  it('should display correct status styling', () => {
    // Arrange
    const suspendedService = { ...mockService, status: 'suspended' as const };
    render(<ServiceCard service={suspendedService} onManage={jest.fn()} />);

    // Act
    const statusBadge = screen.getByText('suspended');

    // Assert
    expect(statusBadge).toHaveClass('bg-red-100', 'text-red-800');
  });

  it('should format creation date correctly', () => {
    // Arrange
    render(<ServiceCard service={mockService} onManage={jest.fn()} />);

    // Assert
    expect(screen.getByText('Created: 1/1/2024')).toBeInTheDocument();
  });
});
\`\`\`

### 12.3 Integration Testing

**API Integration Tests:**

\`\`\`typescript
// tests/integration/api/customers.test.ts
import request from 'supertest';
import { createTestApp } from '../helpers/test-app';
import { setupTestDatabase, cleanupTestDatabase } from '../helpers/test-database';

describe('/api/customers', () => {
  let app: any;
  let testDb: any;

  beforeAll(async () => {
    testDb = await setupTestDatabase();
    app = createTestApp(testDb);
  });

  afterAll(async () => {
    await cleanupTestDatabase(testDb);
  });

  beforeEach(async () => {
    await testDb.query('TRUNCATE TABLE customers CASCADE');
  });

  describe('POST /api/customers/register', () => {
    it('should register a new customer successfully', async () => {
      // Arrange
      const customerData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'SecurePass123!',
        accountType: 'individual',
        termsAccepted: true
      };

      // Act
      const response = await request(app)
        .post('/api/customers/register')
        .send(customerData)
        .expect(201);

      // Assert
      expect(response.body).toMatchObject({
        success: true,
        customer: {
          id: expect.any(String),
          email: customerData.email.toLowerCase(),
          firstName: customerData.firstName,
          lastName: customerData.lastName,
          accountType: customerData.accountType,
          status: 'active'
        }
      });

      // Verify database record
      const dbRecord = await testDb.query(
        'SELECT * FROM customers WHERE email = $1',
        [customerData.email.toLowerCase()]
      );
      expect(dbRecord).toHaveLength(1);
      expect(dbRecord[0].password_hash).not.toBe(customerData.password);
    });

    it('should return 400 for invalid email format', async () => {
      // Arrange
      const invalidData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'invalid-email',
        password: 'SecurePass123!',
        accountType: 'individual',
        termsAccepted: true
      };

      // Act & Assert
      const response = await request(app)
        .post('/api/customers/register')
        .send(invalidData)
        .expect(400);

      expect(response.body).toMatchObject({
        error: 'Validation failed',
        details: expect.arrayContaining([
          expect.objectContaining({
            field: 'email',
            message: expect.stringContaining('Invalid email format')
          })
        ])
      });
    });

    it('should return 409 for duplicate email', async () => {
      // Arrange
      const customerData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'SecurePass123!',
        accountType: 'individual',
        termsAccepted: true
      };

      // Create first customer
      await request(app)
        .post('/api/customers/register')
        .send(customerData)
        .expect(201);

      // Act & Assert - Try to create duplicate
      const response = await request(app)
        .post('/api/customers/register')
        .send(customerData)
        .expect(409);

      expect(response.body).toMatchObject({
        error: 'Email address already exists'
      });
    });
  });

  describe('POST /api/customers/login', () => {
    let existingCustomer: any;

    beforeEach(async () => {
      // Create a test customer
      const registerResponse = await request(app)
        .post('/api/customers/register')
        .send({
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          password: 'SecurePass123!',
          accountType: 'individual',
          termsAccepted: true
        });
      
      existingCustomer = registerResponse.body.customer;
    });

    it('should login with valid credentials', async () => {
      // Act
      const response = await request(app)
        .post('/api/customers/login')
        .send({
          email: 'john.doe@example.com',
          password: 'SecurePass123!'
        })
        .expect(200);

      // Assert
      expect(response.body).toMatchObject({
        success: true,
        customer: {
          id: existingCustomer.id,
          email: existingCustomer.email
        },
        accessToken: expect.any(String),
        refreshToken: expect.any(String)
      });
    });

    it('should fail login with invalid password', async () => {
      // Act
      const response = await request(app)
        .post('/api/customers/login')
        .send({
          email: 'john.doe@example.com',
          password: 'WrongPassword'
        })
        .expect(401);

      // Assert
      expect(response.body).toMatchObject({
        success: false,
        error: 'Invalid credentials'
      });
    });

    it('should implement rate limiting for failed attempts', async () => {
      // Arrange - Make multiple failed attempts
      const failedAttempts = Array(6).fill(null).map(() =>
        request(app)
          .post('/api/customers/login')
          .send({
            email: 'john.doe@example.com',
            password: 'WrongPassword'
          })
      );

      // Act
      await Promise.all(failedAttempts);

      // Assert - Next attempt should be rate limited
      const response = await request(app)
        .post('/api/customers/login')
        .send({
          email: 'john.doe@example.com',
          password: 'SecurePass123!'
        })
        .expect(429);

      expect(response.body).toMatchObject({
        error: expect.stringContaining('Too many failed attempts')
      });
    });
  });
});
\`\`\`

**Database Integration Tests:**

\`\`\`typescript
// tests/integration/database/customer-dao.test.ts
import { CustomerDAO } from '@/dao/customer.dao';
import { setupTestDatabase, cleanupTestDatabase } from '../helpers/test-database';

describe('CustomerDAO Integration', () => {
  let customerDAO: CustomerDAO;
  let testDb: any;

  beforeAll(async () => {
    testDb = await setupTestDatabase();
    customerDAO = new CustomerDAO(testDb);
  });

  afterAll(async () => {
    await cleanupTestDatabase(testDb);
  });

  beforeEach(async () => {
    await testDb.query('TRUNCATE TABLE customers CASCADE');
  });

  describe('create', () => {
    it('should create customer and profile records in transaction', async () => {
      // Arrange
      const customerData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        passwordHash: '$2b$12$hashedpassword',
        accountType: 'individual' as const,
        termsAccepted: true,
        timezone: 'America/New_York',
        languagePreference: 'en'
      };

      // Act
      const result = await customerDAO.create(customerData);

      // Assert
      expect(result).toMatchObject({
        id: expect.any(String),
        email: customerData.email,
        firstName: customerData.firstName,
        lastName: customerData.lastName,
        accountType: customerData.accountType,
        status: 'active'
      });

      // Verify customer record
      const customerRecord = await testDb.query(
        'SELECT * FROM customers WHERE id = $1',
        [result.id]
      );
      expect(customerRecord).toHaveLength(1);

      // Verify profile record
      const profileRecord = await testDb.query(
        'SELECT * FROM customer_profiles WHERE customer_id = $1',
        [result.id]
      );
      expect(profileRecord).toHaveLength(1);
      expect(profileRecord[0].timezone).toBe(customerData.timezone);
    });

    it('should rollback transaction on profile creation failure', async () => {
      // Arrange
      const customerData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        passwordHash: '$2b$12$hashedpassword',
        accountType: 'individual' as const,
        termsAccepted: true
      };

      // Mock profile creation failure
      const originalQuery = testDb.query;
      testDb.query = jest.fn().mockImplementation((sql, params) => {
        if (sql.includes('INSERT INTO customer_profiles')) {
          throw new Error('Profile creation failed');
        }
        return originalQuery.call(testDb, sql, params);
      });

      // Act & Assert
      await expect(customerDAO.create(customerData)).rejects.toThrow('Profile creation failed');

      // Verify no customer record was created
      const customerRecords = await originalQuery.call(testDb, 'SELECT * FROM customers');
      expect(customerRecords).toHaveLength(0);

      // Restore original query method
      testDb.query = originalQuery;
    });
  });

  describe('findById', () => {
    it('should return customer with profile data', async () => {
      // Arrange
      const customer = await customerDAO.create({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        passwordHash: '$2b$12$hashedpassword',
        accountType: 'individual',
        termsAccepted: true,
        timezone: 'UTC',
        languagePreference: 'en'
      });

      // Act
      const result = await customerDAO.findById(customer.id);

      // Assert
      expect(result).toMatchObject({
        id: customer.id,
        email: customer.email,
        profile: {
          timezone: 'UTC',
          languagePreference: 'en'
        }
      });
    });

    it('should return null for non-existent customer', async () => {
      // Act
      const result = await customerDAO.findById('non-existent-id');

      // Assert
      expect(result).toBeNull();
    });
  });
});
\`\`\`

### 12.4 End-to-End Testing

**Playwright E2E Tests:**

\`\`\`typescript
// tests/e2e/customer-registration.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Customer Registration Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should complete full registration process', async ({ page }) => {
    // Navigate to registration
    await page.click('text=Get Started');
    await expect(page).toHaveURL('/auth/register');

    // Fill registration form
    await page.fill('[data-testid=firstName]', 'John');
    await page.fill('[data-testid=lastName]', 'Doe');
    await page.fill('[data-testid=email]', 'john.doe@example.com');
    await page.fill('[data-testid=password]', 'SecurePass123!');
    await page.fill('[data-testid=confirmPassword]', 'SecurePass123!');
    
    // Select account type
    await page.selectOption('[data-testid=accountType]', 'individual');
    
    // Accept terms
    await page.check('[data-testid=termsAccepted]');
    
    // Submit form
    await page.click('[data-testid=submitButton]');
    
    // Wait for success message
    await expect(page.locator('[data-testid=successMessage]')).toBeVisible();
    
    // Should redirect to dashboard
    await expect(page).toHaveURL('/dashboard');
    
    // Verify dashboard content
    await expect(page.locator('text=Welcome, John')).toBeVisible();
    await expect(page.locator('[data-testid=activeServices]')).toContainText('0');
  });

  test('should show validation errors for invalid input', async ({ page }) => {
    await page.click('text=Get Started');
    
    // Try to submit empty form
    await page.click('[data-testid=submitButton]');
    
    // Check for validation errors
    await expect(page.locator('[data-testid=firstName-error]')).toContainText('First name is required');
    await expect(page.locator('[data-testid=email-error]')).toContainText('Email is required');
    
    // Fill invalid email
    await page.fill('[data-testid=email]', 'invalid-email');
    await page.blur('[data-testid=email]');
    
    await expect(page.locator('[data-testid=email-error]')).toContainText('Invalid email format');
  });

  test('should handle duplicate email registration', async ({ page }) => {
    // First registration
    await page.click('text=Get Started');
    await page.fill('[data-testid=firstName]', 'John');
    await page.fill('[data-testid=lastName]', 'Doe');
    await page.fill('[data-testid=email]', 'duplicate@example.com');
    await page.fill('[data-testid=password]', 'SecurePass123!');
    await page.fill('[data-testid=confirmPassword]', 'SecurePass123!');
    await page.selectOption('[data-testid=accountType]', 'individual');
    await page.check('[data-testid=termsAccepted]');
    await page.click('[data-testid=submitButton]');
    
    // Wait for success and logout
    await expect(page).toHaveURL('/dashboard');
    await page.click('[data-testid=logoutButton]');
    
    // Try to register with same email
    await page.click('text=Get Started');
    await page.fill('[data-testid=firstName]', 'Jane');
    await page.fill('[data-testid=lastName]', 'Smith');
    await page.fill('[data-testid=email]', 'duplicate@example.com');
    await page.fill('[data-testid=password]', 'AnotherPass123!');
    await page.fill('[data-testid=confirmPassword]', 'AnotherPass123!');
    await page.selectOption('[data-testid=accountType]', 'individual');
    await page.check('[data-testid=termsAccepted]');
    await page.click('[data-testid=submitButton]');
    
    // Should show error message
    await expect(page.locator('[data-testid=errorMessage]')).toContainText('Email already exists');
  });
});

// tests/e2e/service-management.spec.ts
test.describe('Service Management', () => {
  test.beforeEach(async ({ page }) => {
    // Login as existing customer
    await page.goto('/auth/login');
    await page.fill('[data-testid=email]', 'test@example.com');
    await page.fill('[data-testid=password]', 'TestPass123!');
    await page.click('[data-testid=loginButton]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should create virtual machine service', async ({ page }) => {
    // Navigate to service creation
    await page.click('[data-testid=addServiceButton]');
    await expect(page).toHaveURL('/services/register');
    
    // Fill service form
    await page.selectOption('[data-testid=serviceType]', 'virtual-machine');
    await page.fill('[data-testid=serviceName]', 'Test Web Server');
    
    // Configure VM specifications
    await page.fill('[data-testid=cpu]', '2');
    await page.fill('[data-testid=memory]', '4');
    await page.fill('[data-testid=storage]', '100');
    await page.selectOption('[data-testid=operatingSystem]', 'ubuntu');
    
    // Select payment method
    await page.selectOption('[data-testid=paymentMethod]', 'credit-card');
    
    // Submit form
    await page.click('[data-testid=submitButton]');
    
    // Wait for success message
    await expect(page.locator('[data-testid=successMessage]')).toBeVisible();
    
    // Should redirect to dashboard
    await expect(page).toHaveURL('/dashboard');
    
    // Verify service appears in dashboard
    await expect(page.locator('[data-testid=serviceCard]')).toContainText('Test Web Server');
    await expect(page.locator('[data-testid=serviceCard]')).toContainText('virtual machine');
  });

  test('should register domain service', async ({ page }) => {
    await page.click('[data-testid=addServiceButton]');
    
    // Select domain registration
    await page.selectOption('[data-testid=serviceType]', 'domain-registration');
    await page.fill('[data-testid=serviceName]', 'My Company Domain');
    await page.fill('[data-testid=domainName]', 'mycompany.com');
    await page.selectOption('[data-testid=paymentMethod]', 'paypal');
    
    await page.click('[data-testid=submitButton]');
    
    await expect(page.locator('[data-testid=successMessage]')).toBeVisible();
    await expect(page).toHaveURL('/dashboard');
    
    // Verify domain service
    await expect(page.locator('[data-testid=serviceCard]')).toContainText('My Company Domain');
    await expect(page.locator('[data-testid=serviceCard]')).toContainText('domain registration');
  });
});
\`\`\`

### 12.5 Performance Testing

**Load Testing with Artillery:**

\`\`\`yaml
# tests/performance/load-test.yml
config:
  target: 'http://localhost:3000'
  phases:
    - duration: 60
      arrivalRate: 5
      name: "Warm up"
    - duration: 120
      arrivalRate: 10
      name: "Ramp up load"
    - duration: 300
      arrivalRate: 20
      name: "Sustained load"
  payload:
    path: "./test-data/customers.csv"
    fields:
      - "email"
      - "password"
  processor: "./load-test-processor.js"

scenarios:
  - name: "Customer Registration Flow"
    weight: 30
    flow:
      - post:
          url: "/api/customers/register"
          json:
            firstName: "Load"
            lastName: "Test"
            email: "{{ email }}"
            password: "{{ password }}"
            accountType: "individual"
            termsAccepted: true
          capture:
            - json: "$.customer.id"
              as: "customerId"
          expect:
            - statusCode: 201

  - name: "Customer Login Flow"
    weight: 50
    flow:
      - post:
          url: "/api/customers/login"
          json:
            email: "{{ email }}"
            password: "{{ password }}"
          capture:
            - json: "$.accessToken"
              as: "accessToken"
          expect:
            - statusCode: 200
      - get:
          url: "/api/customers/profile"
          headers:
            Authorization: "Bearer {{ accessToken }}"
          expect:
            - statusCode: 200

  - name: "Service Creation Flow"
    weight: 20
    flow:
      - post:
          url: "/api/customers/login"
          json:
            email: "{{ email }}"
            password: "{{ password }}"
          capture:
            - json: "$.accessToken"
              as: "accessToken"
      - post:
          url: "/api/services"
          headers:
            Authorization: "Bearer {{ accessToken }}"
          json:
            serviceType: "virtual-machine"
            serviceName: "Load Test VM"
            configuration:
              cpu: 2
              memory: 4
              storage: 100
              operatingSystem: "ubuntu"
            paymentMethod: "credit-card"
          expect:
            - statusCode: 201
\`\`\`

**Performance Test Processor:**

\`\`\`javascript
// tests/performance/load-test-processor.js
module.exports = {
  generateTestData,
  validateResponse,
  setupCustomer
};

function generateTestData(userContext, events, done) {
  // Generate unique test data for each virtual user
  userContext.vars.email = `loadtest${Date.now()}${Math.random()}@example.com`;
  userContext.vars.password = 'LoadTest123!';
  return done();
}

function validateResponse(requestParams, response, context, ee, next) {
  // Custom response validation
  if (response.statusCode !== 200 && response.statusCode !== 201) {
    console.error(`Unexpected status code: ${response.statusCode}`);
    console.error(`Response body: ${response.body}`);
  }
  
  // Track response times
  if (response.timings && response.timings.response > 2000) {
    console.warn(`Slow response detected: ${response.timings.response}ms`);
  }
  
  return next();
}

function setupCustomer(userContext, events, done) {
  // Pre-create customer for login tests
  const customerData = {
    firstName: 'Load',
    lastName: 'Test',
    email: userContext.vars.email,
    password: userContext.vars.password,
    accountType: 'individual',
    termsAccepted: true
  };
  
  // This would typically make an API call to create the customer
  // For this example, we'll just set the context
  userContext.vars.customerId = `customer-${Date.now()}`;
  
  return done();
}
\`\`\`

### 12.6 Security Testing

**Security Test Suite:**

\`\`\`typescript
// tests/security/authentication.security.test.ts
import request from 'supertest';
import { createTestApp } from '../helpers/test-app';

describe('Authentication Security Tests', () => {
  let app: any;

  beforeAll(async () => {
    app = createTestApp();
  });

  describe('Password Security', () => {
    it('should reject weak passwords', async () => {
      const weakPasswords = [
        'password',
        '123456',
        'qwerty',
        'abc123',
        'password123'
      ];

      for (const password of weakPasswords) {
        const response = await request(app)
          .post('/api/customers/register')
          .send({
            firstName: 'Test',
            lastName: 'User',
            email: `test${Date.now()}@example.com`,
            password,
            accountType: 'individual',
            termsAccepted: true
          });

        expect(response.status).toBe(400);
        expect(response.body.details).toContainEqual(
          expect.objectContaining({
            field: 'password',
            message: expect.stringContaining('Password must contain')
          })
        );
      }
    });

    it('should enforce password complexity requirements', async () => {
      const testCases = [
        { password: 'NoNumbers!', missing: 'number' },
        { password: 'nonumbersorspecial', missing: 'uppercase, number, and special character' },
        { password: 'NOLOWERCASE123!', missing: 'lowercase' },
        { password: 'NoSpecialChars123', missing: 'special character' }
      ];

      for (const testCase of testCases) {
        const response = await request(app)
          .post('/api/customers/register')
          .send({
            firstName: 'Test',
            lastName: 'User',
            email: `test${Date.now()}@example.com`,
            password: testCase.password,
            accountType: 'individual',
            termsAccepted: true
          });

        expect(response.status).toBe(400);
      }
    });
  });

  describe('Rate Limiting', () => {
    it('should implement rate limiting for login attempts', async () => {
      const email = 'ratelimit@example.com';
      
      // Make multiple failed login attempts
      const attempts = Array(6).fill(null).map(() =>
        request(app)
          .post('/api/customers/login')
          .send({
            email,
            password: 'WrongPassword'
          })
      );

      const responses = await Promise.all(attempts);
      
      // First 5 should return 401 (unauthorized)
      responses.slice(0, 5).forEach(response => {
        expect(response.status).toBe(401);
      });
      
      // 6th should return 429 (too many requests)
      expect(responses[5].status).toBe(429);
      expect(responses[5].body.error).toContain('Too many failed attempts');
    });
  });

  describe('Input Validation', () => {
    it('should prevent SQL injection in email field', async () => {
      const maliciousInputs = [
        "'; DROP TABLE customers; --",
        "' OR '1'='1",
        "admin'/*",
        "' UNION SELECT * FROM customers --"
      ];

      for (const maliciousInput of maliciousInputs) {
        const response = await request(app)
          .post('/api/customers/login')
          .send({
            email: maliciousInput,
            password: 'AnyPassword'
          });

        // Should either return validation error or unauthorized, never 500
        expect([400, 401]).toContain(response.status);
        expect(response.body).not.toHaveProperty('stack');
      }
    });

    it('should sanitize XSS attempts in input fields', async () => {
      const xssPayloads = [
        '<script>alert("xss")</script>',
        'javascript:alert("xss")',
        '<img src="x" onerror="alert(1)">',
        '"><script>alert("xss")</script>'
      ];

      for (const payload of xssPayloads) {
        const response = await request(app)
          .post('/api/customers/register')
          .send({
            firstName: payload,
            lastName: 'Test',
            email: 'test@example.com',
            password: 'Sec
