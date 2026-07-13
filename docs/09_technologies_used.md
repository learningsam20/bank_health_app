# Technologies Used

The technology stack for Aarohan AI is selected for its high scalability, security, and integration capabilities with digital public infrastructure (DPI) ecosystems.

## 1. Client-Side Presentation
* **React 19 & TypeScript**: Provides a robust, type-safe, and highly responsive state engine for complex dashboards.
* **Vite**: Modern front-end build tool optimizing build times.
* **Tailwind CSS**: Rapid styling framework for custom layout controls.
* **Motion (motion/react)**: Animating UI state shifts, route navigations, and checklist expansions.
* **Recharts & D3.js**: Standard rendering libraries for credit rating radar charts, flow streams, and risk matrices.

---

## 2. Server-Side & Integration Layers
* **Node.js & Express**: Full-stack API controller, lightweight route router, and Vite dev proxy.
* **Python (FastAPI)**: Runs high-performance numerical operations and houses ML-based cash projection services.
* **LangGraph & @google/genai**: Framework of choice for structured multi-agent loops and server-side Gemini API calls.
* **Temporal / Airflow**: Manages long-running asynchronous data-pull pipelines (e.g., waiting for AA approval).

---

## 3. Storage and Feature Management
* **PostgreSQL**: Highly reliable relational database containing transaction states, borrower records, and auditing histories.
* **Redis**: Fast, in-memory cache for session records, dynamic configurations, and active linter models.
* **Feast Feature Store**: Standardized library mapping features (e.g., Average Daily UPI Volume) to both training and production pipelines.
* **Neo4j Graph Database**: Maps company networks, shared addresses, and vendor linkages to flag round-tripping or circular GST fraud.

---

## 4. Machine Learning & LLM Stack
* **XGBoost / LightGBM**: Powers tabular machine learning tasks, such as predicting default likelihood using alternate cash-flow features.
* **Google Gemini Pro (`gemini-3.5-flash`)**: Used for underwriting rationale writing, case summarization, dynamic borrower score nudges, and interactive chat consultations.
* **PyTorch**: Custom time-series neural networks predicting future revenue peaks and stress parameters based on past UPI settlements.

---

## 5. Deployment & Security Infrastructure
* **Docker & Kubernetes**: Simplifies horizontal scaling of agent endpoints across multi-tenant regions.
* **OAuth 2.0 & JWT**: Role-based access controls isolating underwriters from system configuration files.
* **gRPC**: Low-latency communication framework connecting the node frontend with Python data agents.
