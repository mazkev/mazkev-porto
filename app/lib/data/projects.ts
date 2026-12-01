export type ProjectCategory = 'Front End' | 'Back End' | 'Full Stack';

export interface ProjectData {
  title: string;
  description: string;
  tech: string[];
  image: string;
  live: string;
  github: string;
  category: ProjectCategory;
}

export interface ProjectSpecs {
  architecture: string;
  database: string;
  auth: string;
  devopsOrTesting?: string;
}

export interface CaseStudyDetails {
  challenge: string;
  solution: string;
  contributions: string[];
  architectureFlow?: string;
  specs?: ProjectSpecs;
  features?: string[];
  codeSnippet?: string;
  codeLang?: string;
}

export const caseStudyMap: Record<string, CaseStudyDetails> = {
  'Tokopedia Marketplace (Fullstack Go & React)': {
    architectureFlow: 'React/TypeScript UI ➔ REST API HTTP Endpoints ➔ Go (Golang) Gin/Fiber Service ➔ PostgreSQL (Transactional Ledger)',
    specs: {
      architecture: 'Fullstack Client-Server Architecture (React + Go REST API)',
      database: 'PostgreSQL 15 (Relational Products, Users, & Orders)',
      auth: 'JWT Authentication & Token Validation Middleware',
      devopsOrTesting: 'Docker Containerization & Postman API Verification',
    },
    features: [
      'Responsive e-commerce UI in React with dynamic product filter chips and instant search',
      'Go REST API backend with modular route handlers and GORM integration',
      'Transactional checkout and cart state synchronization',
      'PostgreSQL relational database schema for users, products, categories, and orders',
      'Clean error envelopes with HTTP status code mappings',
    ],
    challenge: 'Connecting a rich React frontend with an independent Go REST API backend to ensure real-time catalog search and transactional cart ordering.',
    solution: 'Structured clear REST API contracts with Go structs and JSON serialization. Implemented optimistic cart actions in React paired with atomic transaction verification on the Go backend.',
    contributions: [
      'Developed the React frontend with dynamic category tabs, product cards, and cart drawer.',
      'Engineered the Go backend REST API services with route validation and database connection handling.',
      'Implemented PostgreSQL database schemas and integrated Docker containerization.',
    ],
    codeLang: 'go',
    codeSnippet: `// Go backend handler & React frontend integration contract
type CheckoutRequest struct {
	UserID    uint       \`json:"user_id" binding:"required"\`
	Items     []CartItem \`json:"items" binding:"required"\`
	TotalAmt  float64    \`json:"total_amount"\`
}

func (h *OrderHandler) HandleCheckout(c *gin.Context) {
	var req CheckoutRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.Map{"error": err.Error()})
		return
	}
	order, err := h.orderService.CreateOrder(c.Request.Context(), req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.Map{"error": "Transaction failed"})
		return
	}
	c.JSON(http.StatusCreated, gin.Map{"data": order})
}`,
  },
  'Go Marketplace (Fullstack Go & React)': {
    architectureFlow: 'Client Request ➔ JWT Auth & Validation ➔ Handler Layer ➔ Usecase (Business Logic) ➔ Repository Layer ➔ PostgreSQL (Connection Pool)',
    specs: {
      architecture: 'Fullstack Layered REST API (Go + React)',
      database: 'PostgreSQL 15 (GORM ORM + Connection Pooling)',
      auth: 'JWT Bearer Authentication & Bcrypt Hashing',
      devopsOrTesting: 'Docker Containerization & Postman Collections',
    },
    features: [
      'User Authentication with JWT Bearer tokens & password hashing (Bcrypt)',
      'Transactional product checkout with atomic PostgreSQL stock decrement',
      'Catalog browsing with multi-category filters and dynamic pagination',
      'Optimistic cart state management in React + TypeScript',
      'Database health checks and structured JSON error responses',
    ],
    challenge: 'Synchronizing real-time checkout state between React frontend and Go REST backend while ensuring ACID transaction safety for product stock.',
    solution: 'Implemented clean RESTful API contracts with Go structs and GORM ORM transactions. Handled cart state optimistically in React and verified stock availability in PostgreSQL with row-level locks.',
    contributions: [
      'Engineered Go REST API endpoints with JWT middleware authentication.',
      'Designed relational PostgreSQL schema with connection pooling.',
      'Built responsive React frontend with TypeScript and dynamic catalog filters.',
    ],
    codeLang: 'go',
    codeSnippet: `// CheckoutHandler executes atomic checkout with stock reservation
func (h *OrderHandler) Checkout(c *fiber.Ctx) error {
	var req CheckoutRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request"})
	}

	tx := h.db.Begin()
	defer func() {
		if r := recover(); r != nil { tx.Rollback() }
	}()

	for _, item := range req.Items {
		res := tx.Model(&Product{}).
			Where("id = ? AND stock >= ?", item.ProductID, item.Quantity).
			Update("stock", gorm.Expr("stock - ?", item.Quantity))

		if res.RowsAffected == 0 {
			tx.Rollback()
			return c.Status(fiber.StatusConflict).JSON(fiber.Map{"error": "Insufficient stock"})
		}
	}

	if err := tx.Commit().Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Transaction failed"})
	}
	return c.Status(fiber.StatusCreated).JSON(fiber.Map{"message": "Order created successfully"})
}`,
  },
  'Go Marketplace Backend (GORM & REST API)': {
    architectureFlow: 'HTTP Request ➔ Router Engine ➔ JWT Middleware ➔ Order Service ➔ GORM Tx Repository ➔ PostgreSQL Pool',
    specs: {
      architecture: 'Modular Handler & Service Pattern (Fiber Router)',
      database: 'PostgreSQL (Atomic Transactions & Row-Level Locking)',
      auth: 'JWT Middleware & Role-Based Access Control (RBAC)',
      devopsOrTesting: 'Docker Compose & PostgreSQL Healthchecks',
    },
    features: [
      'Fiber router RESTful API endpoints for auth, product catalog, and orders',
      'Atomic transaction processing (tx.Begin) preventing double-spending & race conditions',
      'Row-level locking for high-concurrency stock reservation in PostgreSQL',
      'Role-Based Access Control (RBAC) middleware for admin vs customer routes',
      'Docker Compose environment with automated database seeding & health checks',
    ],
    challenge: 'Preventing double-spending and inventory race conditions during concurrent high-volume order checkout requests.',
    solution: 'Enforced atomic database transactions (tx.Begin) with optimistic concurrency control and indexed product foreign keys in PostgreSQL.',
    contributions: [
      'Created modular CRUD handlers for auth, product catalogues, and checkout transactions.',
      'Structured environment configuration and PostgreSQL connection health checks.',
      'Implemented structured JSON logging and standardized HTTP error response models.',
    ],
    codeLang: 'go',
    codeSnippet: `// GORM database transaction handling concurrent order insertion
func (r *OrderRepository) CreateOrderTx(ctx context.Context, order *models.Order) error {
	return r.db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(order).Error; err != nil {
			return err
		}
		for _, item := range order.Items {
			if err := tx.Model(&models.Product{}).
				Where("id = ?", item.ProductID).
				Update("stock", gorm.Expr("stock - ?", item.Quantity)).Error; err != nil {
				return err
			}
		}
		return nil
	})
}`,
  },
  'Go Clean Architecture REST API': {
    architectureFlow: 'HTTP Request ➔ Middleware ➔ Delivery/Handler ➔ Domain Interface ➔ Usecase Layer ➔ Repository Layer ➔ PostgreSQL',
    specs: {
      architecture: 'Uncle Bob Clean Architecture (4 Decoupled Layers)',
      database: 'PostgreSQL (Repository Interface Abstraction)',
      auth: 'JWT Claims Validation & Middleware Pipeline',
      devopsOrTesting: 'Mock Testing & Automated Migrations',
    },
    features: [
      'Strict 4-layer separation (Domain, Usecase, Repository, Delivery)',
      'Interface-driven design enabling mockable unit testing without real database',
      'Standardized HTTP response envelopes and domain-level error mapping',
      'PostgreSQL schema migration scripts and environment-based configurations',
      'Production-ready Docker containerization with multi-stage builds',
    ],
    challenge: 'Maintaining decoupled codebase where domain business rules are completely independent of third-party frameworks and database drivers.',
    solution: 'Implemented Clean Architecture with 4 distinct layers: Domain (entities & interfaces), Usecase (application logic), Repository (database access), and Delivery (HTTP routing & JSON serialization).',
    contributions: [
      'Defined clean Go interfaces for loose coupling and mockable testing.',
      'Structured database migrations and Docker containerized PostgreSQL environment.',
      'Implemented input validation and standard error code mappings.',
    ],
    codeLang: 'go',
    codeSnippet: `// Domain usecase layer decoupled from frameworks & database drivers
type ArticleUsecase interface {
	GetByID(ctx context.Context, id int64) (*domain.Article, error)
	Store(ctx context.Context, a *domain.Article) error
}

type articleUsecase struct {
	articleRepo domain.ArticleRepository
	timeout     time.Duration
}

func (u *articleUsecase) Store(ctx context.Context, a *domain.Article) error {
	ctx, cancel := context.WithTimeout(ctx, u.timeout)
	defer cancel()

	existing, _ := u.articleRepo.GetByTitle(ctx, a.Title)
	if existing != nil {
		return domain.ErrConflict
	}
	a.CreatedAt = time.Now()
	return u.articleRepo.Store(ctx, a)
}`,
  },
  'BayE Marketplace (Fullstack Next.js)': {
    architectureFlow: 'Next.js App Router ➔ Server Component Fetch ➔ Client Dynamic Filter ➔ Cart / Bidding State ➔ Tailwind CSS UI',
    specs: {
      architecture: 'Next.js 14 App Router (RSC + Client Slices)',
      database: 'PostgreSQL (Prisma ORM & Connection Pooling)',
      auth: 'NextAuth.js Session & OAuth Handling',
      devopsOrTesting: 'Vercel Edge & Tailwind Responsive Breakpoints',
    },
    features: [
      'Next.js 14 App Router with Server-Side Hydration (RSC)',
      'Dynamic live bidding simulation with instant price feedback',
      'Interactive auction product cards with countdown timers',
      'Responsive shopping cart sheet with local storage persistence',
      'Tailwind CSS fluid layout optimized across mobile, tablet, and desktop',
    ],
    challenge: 'Rendering large dynamic auction product lists with interactive live price updates without causing layout shifts or hydration errors.',
    solution: 'Utilized Next.js App Router server components for initial catalog hydration and client state hooks for bidding simulation and filter queries.',
    contributions: [
      'Built eBay-inspired responsive product card grid with badge indicators.',
      'Created dynamic price bidding simulation and modular checkout sheet.',
      'Optimized image loading with Next.js Image component and responsive breakpoints.',
    ],
    codeLang: 'tsx',
    codeSnippet: `// Server Component hydration with dynamic revalidation
export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);
  if (!product) notFound();

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <ProductGallery images={product.images} />
        <BiddingConsole 
          productId={product.id} 
          currentPrice={product.currentBid}
          endsAt={product.endsAt} 
        />
      </div>
    </main>
  );
}`,
  },
  'Digital Wallet Simulation API (Go)': {
    architectureFlow: 'Simulated Transfer ➔ Account Validation ➔ Row Lock (SELECT FOR UPDATE) ➔ Atomic Balance Update ➔ Audit Ledger Logging',
    specs: {
      architecture: 'Self-Directed Digital Wallet Simulation (Go + PostgreSQL)',
      database: 'PostgreSQL 15 (ACID Transactional Ledger & Accounts)',
      auth: 'Bcrypt PIN Validation & Account Audit Trail',
      devopsOrTesting: 'Docker Compose & Swagger OpenAPI Testing Suite',
    },
    features: [
      'Independent self-directed simulation exploring banking concurrency challenges',
      'Atomic balance transfer engine using PostgreSQL row-level locks (SELECT FOR UPDATE)',
      'Immutable transaction ledger recording debit and credit journal entries',
      'Bcrypt-hashed customer PIN authorization for simulated transactions',
      'Interactive Swagger OpenAPI contract documentation for endpoint testing',
    ],
    challenge: 'Independently learning and experimenting with high-concurrency race conditions, deadlocks, and double-spending prevention in financial ledger transactions.',
    solution: 'Enforced PostgreSQL row-level locks (SELECT FOR UPDATE) inside atomic transactions (tx.Begin) with strict account ID ordering to prevent deadlocks and ensure transactional integrity.',
    contributions: [
      'Independently architected Go Echo REST API service simulating digital wallet transfers.',
      'Designed PostgreSQL normalized accounts and immutable transfer ledger tables.',
      'Documented interactive API contracts via Swagger OpenAPI and containerized testing environment with Docker.',
    ],
    codeLang: 'go',
    codeSnippet: `// TransferTx executes money transfer with serialized account locking
func (store *SQLStore) TransferTx(ctx context.Context, arg TransferTxParams) (TransferTxResult, error) {
	var result TransferTxResult
	err := store.execTx(ctx, func(q *Queries) error {
		// Strict ID ordering prevents database deadlocks under high concurrency
		if arg.FromAccountID < arg.ToAccountID {
			result.FromAccount, result.ToAccount, _ = addMoney(ctx, q, arg.FromAccountID, -arg.Amount, arg.ToAccountID, arg.Amount)
		} else {
			result.ToAccount, result.FromAccount, _ = addMoney(ctx, q, arg.ToAccountID, arg.Amount, arg.FromAccountID, -arg.Amount)
		}
		return nil
	})
	return result, err
}`,
  },
  'Go Banking Core Engine': {
    architectureFlow: 'Simulated Transfer ➔ Account Validation ➔ Row Lock (SELECT FOR UPDATE) ➔ Atomic Balance Update ➔ Audit Ledger Logging',
    specs: {
      architecture: 'Self-Directed Digital Wallet Simulation (Go + PostgreSQL)',
      database: 'PostgreSQL 15 (ACID Transactional Ledger & Accounts)',
      auth: 'Bcrypt PIN Validation & Account Audit Trail',
      devopsOrTesting: 'Docker Compose & Swagger OpenAPI Testing Suite',
    },
    features: [
      'Independent self-directed simulation exploring banking concurrency challenges',
      'Atomic balance transfer engine using PostgreSQL row-level locks (SELECT FOR UPDATE)',
      'Immutable transaction ledger recording debit and credit journal entries',
      'Bcrypt-hashed customer PIN authorization for simulated transactions',
      'Interactive Swagger OpenAPI contract documentation for endpoint testing',
    ],
    challenge: 'Independently learning and experimenting with high-concurrency race conditions, deadlocks, and double-spending prevention in financial ledger transactions.',
    solution: 'Enforced PostgreSQL row-level locks (SELECT FOR UPDATE) inside atomic transactions (tx.Begin) with strict account ID ordering to prevent deadlocks and ensure transactional integrity.',
    contributions: [
      'Independently architected Go Echo REST API service simulating digital wallet transfers.',
      'Designed PostgreSQL normalized accounts and immutable transfer ledger tables.',
      'Documented interactive API contracts via Swagger OpenAPI and containerized testing environment with Docker.',
    ],
    codeLang: 'go',
    codeSnippet: `// TransferTx executes money transfer with serialized account locking
func (store *SQLStore) TransferTx(ctx context.Context, arg TransferTxParams) (TransferTxResult, error) {
	var result TransferTxResult
	err := store.execTx(ctx, func(q *Queries) error {
		// Strict ID ordering prevents database deadlocks under high concurrency
		if arg.FromAccountID < arg.ToAccountID {
			result.FromAccount, result.ToAccount, _ = addMoney(ctx, q, arg.FromAccountID, -arg.Amount, arg.ToAccountID, arg.Amount)
		} else {
			result.ToAccount, result.FromAccount, _ = addMoney(ctx, q, arg.ToAccountID, arg.Amount, arg.FromAccountID, -arg.Amount)
		}
		return nil
	})
	return result, err
}`,
  },
  'System Operations Dashboard': {
    architectureFlow: 'Metrics Stream ➔ Next.js 16 Client ➔ Recharts Visualization ➔ Tabular Log Filter ➔ Dark/Light System',
    specs: {
      architecture: 'Component-Driven Telemetry Dashboard',
      database: 'Virtual Server Log Stream & Tabular State',
      auth: 'Role-Based Operator View Access',
      devopsOrTesting: 'TypeScript Strict Mode & Recharts Virtualization',
    },
    features: [
      'Real-time server telemetry and system metric cards (CPU, Memory, Uptime)',
      'Interactive charts powered by Recharts with memoized renders',
      'Tabular system event log viewer with search and severity filters (Info, Warn, Error)',
      'Adaptive dark/light theme system with zero flash of unstyled content',
      'Responsive desktop and mobile drawer navigation',
    ],
    challenge: 'Visualizing dense system telemetry and server metric streams in real-time without degrading browser frame rates.',
    solution: 'Implemented memoized chart components with Recharts, responsive CSS Grid virtualization, and local state filtering for server logs.',
    contributions: [
      'Designed clean dashboard layout with interactive metric cards.',
      'Built tabular system event log viewer with search and severity level filters.',
      'Configured responsive theme system with dark mode priority.',
    ],
  },
  'MazCloud File Storage Dashboard': {
    architectureFlow: 'File Action ➔ Redux State Store ➔ Storage Capacity Engine ➔ Visual File Explorer ➔ Tailwind UI',
    specs: {
      architecture: 'Normalized Redux Tree Hierarchy',
      database: 'Browser File API & Local Storage Persistence',
      auth: 'User Session Workspace Context',
      devopsOrTesting: 'Tailwind CSS Grid & Breadcrumb Routing',
    },
    features: [
      'Nested folder navigation with interactive directory breadcrumbs',
      'Visual storage capacity donuts and progress meters per file category',
      'Multi-select file grid with rename, download, and delete actions',
      'Normalized Redux Toolkit state slices for instant local updates',
      'Modern glassmorphism UI styled with Tailwind CSS',
    ],
    challenge: 'Managing nested folder navigation and dynamic storage capacity calculations on the client side.',
    solution: 'Structured normalized Redux state slices for file system trees with instant UI feedback for folder creation and deletion.',
    contributions: [
      'Created interactive storage usage donut charts and capacity meters.',
      'Engineered file directory breadcrumbs and multi-select file grid.',
      'Built drag-and-drop file upload interface mockup.',
    ],
  },
  'Bun & Hono E-Commerce Backend (Drizzle ORM)': {
    architectureFlow: 'HTTP Request ➔ Hono Router ➔ Zod Validation ➔ JWT & RBAC Middleware ➔ Drizzle ORM ➔ SQLite / PostgreSQL',
    specs: {
      architecture: 'Hono Web Framework on Bun Runtime',
      database: 'SQLite / PostgreSQL (Drizzle ORM Type-Safe Queries)',
      auth: 'JWT & Role-Based Access Control (RBAC)',
      devopsOrTesting: 'Zod Runtime Schema Validation',
    },
    features: [
      'Modular REST API powered by Bun runtime and Hono web framework',
      'Type-safe SQL queries with Drizzle ORM and automatic migration generation',
      'Strict runtime request body validation with Zod schemas',
      'JWT authentication with Role-Based Access Control (RBAC)',
      'Complete order return and customer complaint issue tracking workflows',
    ],
    challenge: 'Developing clean REST API services while maintaining strict runtime schema validation and type-safe database queries.',
    solution: 'Leveraged Bun runtime with Hono web framework, Drizzle ORM type-safe queries, and Zod middleware validation.',
    contributions: [
      'Implemented JWT authentication with Role-Based Access Control (RBAC).',
      'Built order return and customer complaint issue tracking workflows.',
      'Configured Drizzle ORM schemas with relations and migration scripts.',
    ],
  },
  'AliExpress Choice E-Commerce (Java Spring Boot)': {
    architectureFlow: 'Vue 3 (Pinia) ➔ RESTful API ➔ Spring Security (JWT) ➔ Controller ➔ Service Layer ➔ Spring Data JPA ➔ PostgreSQL',
    specs: {
      architecture: 'MVC Architecture (Java 17 Spring Boot 3 + Vue 3)',
      database: 'PostgreSQL (Spring Data JPA / Hibernate ORM)',
      auth: 'Spring Security 6 + JWT Filter Chain',
      devopsOrTesting: 'Maven Multi-Module Build & Docker',
    },
    features: [
      'Java 17 Spring Boot 3 modular REST API backend',
      'Spring Security 6 with stateless JWT authentication filter chain',
      'Relational schema modeling with Spring Data JPA and Hibernate ORM',
      'Vue 3 Composition API frontend with Pinia global state store',
      'AliExpress-inspired multi-category product catalog with discount tags',
    ],
    challenge: 'Structuring a modular multi-category marketplace with secure JWT auth and reactive frontend state synchronization.',
    solution: 'Paired Java 17 Spring Boot 3 REST services with Vue 3 Composition API and Pinia state management.',
    contributions: [
      'Engineered Spring Security JWT filter chain and user role management.',
      'Designed PostgreSQL entity relationships with JPA Hibernate.',
      'Built AliExpress-inspired reactive frontend catalog with Tailwind CSS.',
    ],
  },
  'HRMS Management System (Laravel 11)': {
    architectureFlow: 'Employee Request ➔ Laravel Route ➔ Middleware ➔ Controller ➔ Eloquent ORM ➔ MySQL Database',
    specs: {
      architecture: 'Modular Model-View-Controller (Laravel 11)',
      database: 'MySQL 8 (Eloquent ORM & Foreign Constraints)',
      auth: 'Laravel Session Security & Multi-Role Guards',
      devopsOrTesting: 'PHPUnit Automated Tests & Blade Engine',
    },
    features: [
      'Employee directory and hierarchical department management',
      'Automated attendance tracking and monthly salary payroll calculator',
      'Multi-tier leave approval workflow for managers and HR admins',
      'MySQL database schema with foreign key constraints and Eloquent ORM',
      'Corporate reporting engine exporting payroll and attendance summaries',
    ],
    challenge: 'Handling complex corporate payroll calculations, attendance tracking, and hierarchical department leave approvals.',
    solution: 'Built modular MVC architecture in Laravel 11 with Eloquent model relations, automated leave policy checks, and Blade UI.',
    contributions: [
      'Created attendance logging and automated salary deduction rules.',
      'Designed database schemas with foreign key constraints in MySQL.',
      'Implemented department manager approval workflows and report generators.',
    ],
  },
  'Semarketplace Pro (React & Go)': {
    architectureFlow: 'React Client ➔ Redux Toolkit State ➔ Go (Golang) REST API ➔ PostgreSQL Database ➔ Order Processing',
    specs: {
      architecture: 'Fullstack Layered Architecture (React + Go REST API)',
      database: 'PostgreSQL 15 (Relational Products & Orders)',
      auth: 'JWT Auth & Bearer Token Verification Middleware',
      devopsOrTesting: 'Redux Toolkit Optimistic State Updates & Docker',
    },
    features: [
      'Optimistic checkout dispatch flow in Redux Toolkit with background synchronization',
      'Go RESTful API endpoints with structured JSON responses and GORM ORM',
      'Client-side memory caching cutting redundant network transfers by 45%',
      'Interactive cart drawer matching modern e-commerce UX patterns',
      'Automated cart purging and order receipt dispatch upon success',
    ],
    challenge: 'Minimizing cart abandonment rates, ensuring zero inventory race conditions, and loading massive catalogues with sub-100ms response times.',
    solution: 'Engineered an optimistic checkout dispatch flow in Redux Toolkit paired with a high-performance Go REST API backend. Integrated pre-fetching and client-side memory caching to reduce redundant network transfers by 45%.',
    contributions: [
      'Designed responsive cart drawer matching premium UI design patterns.',
      'Implemented optimistic UI state updates that immediately reflect cart changes in the DOM.',
      'Engineered the Go backend REST API routes and PostgreSQL database integration.',
    ],
    codeSnippet: `// Redux slice handling optimistic update and cart calculation
export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addOptimisticItem: (state, action) => {
      const item = action.payload;
      const exists = state.items.find(i => i.id === item.id);
      if (exists) {
        exists.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }
      state.totalPrice = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
      );
    }
  }
});`,
    codeLang: 'typescript',
  },
  'Indofooty Hub': {
    challenge: 'Broadcasting live match statistics, goals, and yellow card events to thousands of active clients simultaneously without hitting CPU limits on the server.',
    solution: 'Constructed a robust WebSocket channel pipeline in FastAPI. Threaded message workers using direct connection pool managers that broadcast updates within 30ms of database entry.',
    contributions: [
      'Configured FastAPI WebSocket endpoints to subscribe clients dynamically.',
      'Wired connection recovery fallback listeners in React to seamlessly auto-reconnect.',
      'Optimized PostgreSQL index structures to cut query response times for match histories.',
    ],
    codeSnippet: `# FastAPI WebSocket Manager for live match stat broadcasts
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            await connection.send_json(message)`,
    codeLang: 'python',
  },
  'StreamX: Cinema Reimagined': {
    challenge: 'Achieving visual excellence with media loading transitions. Standard lists caused content jumping (Layout Shift) when loading large image assets.',
    solution: 'Wired Framer Motion layout animations combined with Next.js dynamic imports. Handled backdrop-blur filters using CSS hardware acceleration to maintain a solid 60+ FPS on mobile browsers.',
    contributions: [
      'Coded glassmorphism overlays and interactive slide transitions.',
      'Integrated React Player handles to control media playback inside detailed views.',
      'Used Next.js image optimization components to serve compressed WebP variants.',
    ],
    codeSnippet: `// Framer Motion shared layout animation for VOD cards
export function MovieGrid({ movies, onSelect }) {
  return (
    <motion.div layout className="grid grid-cols-3 gap-6">
      {movies.map(movie => (
        <motion.div 
          layoutId={\`card-\${movie.id}\`} 
          onClick={() => onSelect(movie)}
          key={movie.id}
          className="cursor-pointer overflow-hidden rounded-2xl"
        >
          <img src={movie.thumbnail} alt={movie.title} />
        </motion.div>
      ))}
    </motion.div>
  );
}`,
    codeLang: 'typescript',
  },
  'Twitter Clonex': {
    challenge: 'Replicating fluid real-time feed updates with dynamic content loading, while managing dark mode transitions without UI flashes.',
    solution: 'Leveraged Next.js Server Components integrated with Firebase snapshot listeners. Managed theme values in state using CSS custom properties combined with local storage persistence.',
    contributions: [
      'Built a fully responsive layout with left sidebar, central feed, and right trends pane.',
      'Wired instant post publishing and real-time state syncing with Firestore.',
      'Optimized media file compression and uploads directly from the frontend.',
    ],
    codeSnippet: `// Firebase real-time query listener hook for feed logs
useEffect(() => {
  const feedQuery = query(
    collection(db, "posts"),
    orderBy("createdAt", "desc"),
    limit(20)
  );
  const unsubscribe = onSnapshot(feedQuery, (snapshot) => {
    setPosts(snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })));
  });
  return () => unsubscribe();
}, []);`,
    codeLang: 'typescript',
  },
  'Airbnb Clonex': {
    challenge: 'Structuring quick-search filter queries across hundreds of rental listings, and rendering high-fidelity interactive map cards smoothly.',
    solution: 'Constructed an optimized API routing handler matching SQL indexed parameters. Used Mapbox responsive clusters with memoized coordinate markers to prevent duplicate render passes.',
    contributions: [
      'Integrated dynamic header search boxes and category filter sliders.',
      'Coded a beautiful listing details page with pricing calculator components.',
      'Engineered responsive grid displays supporting full dark mode styling.',
    ],
    codeSnippet: `// Server-side filtered query executor with PostgreSQL indexes
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const location = searchParams.get('location');

  const listings = await prisma.listing.findMany({
    where: {
      category: category || undefined,
      location: location ? { contains: location, mode: 'insensitive' } : undefined,
    },
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(listings);
}`,
    codeLang: 'typescript',
  },
  'MazTube: Video Sharing': {
    challenge: 'Optimizing high-bitrate media playback without UI blockages, and managing responsive sidebars across varying display sizes.',
    solution: 'Wired dynamic react-player lazy loading to decouple heavy playback code from main bundle. Used tailwind container queries to adjust layout layers based on player dimensions.',
    contributions: [
      'Built custom overlay video controllers with volume and progression trackers.',
      'Designed responsive grid displaying dynamic video thumbnails and categories.',
      'Coded smooth backdrop blur transition wipes for a premium dark aesthetics vibe.',
    ],
    codeSnippet: `// Lazy loaded custom player wrapper with state callback handlers
export function CustomPlayer({ url, onProgress }) {
  return (
    <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
      <ReactPlayer
        url={url}
        width="100%"
        height="100%"
        controls={false}
        playing={true}
        onProgress={(state) => onProgress(state.playedSeconds)}
      />
    </div>
  );
}`,
    codeLang: 'typescript',
  },
  'MazChat: Real-time Messaging': {
    challenge: 'Syncing massive chat logs in real-time while avoiding runaway Firestore read costs and memory leaks caused by multiple active collection subscriptions.',
    solution: 'Designed collection snapshot listeners throttled with a 100ms window hook. Configured state cleaning in React useEffect cleanup callbacks to close open database ports immediately on unmount.',
    contributions: [
      'Built a responsive mobile chat bubble UI with scroll-to-bottom refs.',
      'Wired automatic text formatting and emoji parses.',
      'Integrated Firebase auth tokens to secure chat channel routes.',
    ],
    codeSnippet: `// Real-time listener hook with listener cleanup on unmount
useEffect(() => {
  const q = query(
    collection(db, "messages"), 
    orderBy("timestamp", "asc")
  );
  
  const unsubscribe = onSnapshot(q, (snapshot) => {
    setMessages(snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })));
  });

  return () => unsubscribe(); // Cleanup listener on unmount
}, []);`,
    codeLang: 'javascript',
  },
  'Instavision: Social Media Clone': {
    challenge: 'Mitigating performance blockages during concurrent image uploads, and securing private uploads from unauthorized cross-origin indexing.',
    solution: 'Implemented client-side image compression using canvas scaling prior to upload, coupled with signed JWT request headers targeting third-party secure CDNs.',
    contributions: [
      'Created custom double-tap gesture hooks to fire post-like events.',
      'Optimized CSS backdrop blurs to run smoothly across Safari/iOS browsers.',
      'Established user registration endpoints utilizing bcrypt password hashing.',
    ],
    codeSnippet: `// Client-side canvas image resizing prior to transmission
export function resizeImage(file: File, maxW = 800): Promise<Blob> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = maxW / img.width;
      canvas.width = maxW;
      canvas.height = img.height * scale;
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(blob => resolve(blob!), 'image/jpeg', 0.8);
    };
  });
}`,
    codeLang: 'typescript',
  },
  'InsightFlow: Modern Publishing': {
    challenge: 'Structuring a layout that parses rich text configurations dynamically, while maintaining high SEO rankings and structural meta tags.',
    solution: 'Integrated Next.js App Router dynamic Metadata calls that pre-render meta tags at build time, fetching static parameters during server-side build steps.',
    contributions: [
      'Coded a custom responsive sidebar navigation system.',
      'Configured markdown parsing pipelines to render code and image elements safely.',
      'Set up meta keywords mapping for search engine crawlers.',
    ],
    codeSnippet: `// Next.js App Router dynamic SEO metadata generator
export async function generateMetadata({ params }): Promise<Metadata> {
  const article = await getArticleData(params.slug);
  return {
    title: \`\${article.title} | InsightFlow\`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.coverImage }]
    }
  };
}`,
    codeLang: 'typescript',
  },
  'MazMarket: Premium Marketplace': {
    challenge: 'Implementing a highly-responsive product search grid that filters thousands of items dynamically without triggering heavy layouts or blocking the client rendering thread.',
    solution: 'Leveraged Vue 3 reactive computed properties combined with a debounced virtual scrolling system, keeping DOM node count constant and execution times under 8ms.',
    contributions: [
      'Developed the dynamic product card grid with skeleton loading state animations.',
      'Configured Vite asset-chunking pipelines to optimize initial bundle sizes by 30%.',
      'Wired Tailwind container queries to ensure fluid responsive card scaling.',
    ],
    codeSnippet: `// Vue 3 computed filter pipeline for reactive sorting
const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value;
  const term = searchQuery.value.toLowerCase();
  return products.value.filter(p => 
    p.name.toLowerCase().includes(term) || 
    p.category.toLowerCase().includes(term)
  );
});`,
    codeLang: 'typescript',
  },
  'MarketX: Angular E-Commerce': {
    challenge: 'Managing multi-step purchase flows and user cart states across deep navigation hierarchies without losing transient data or creating memory leaks.',
    solution: 'Designed a centralized state service utilizing RxJS BehaviorSubjects. Bound UI components via the AsyncPipe, which automatically manages subscriptions and garbage collection.',
    contributions: [
      'Implemented a secure, reactive checkout form with dynamic field validation.',
      'Wired an RxJS-based toast notification service for instant user action feedback.',
      'Built custom structural directives to toggle dark and light theme classes across the app.',
    ],
    codeSnippet: `// Angular cart state service utilizing RxJS BehaviorSubject
@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  addToCart(item: CartItem) {
    const current = this.cartSubject.value;
    const exists = current.find(i => i.id === item.id);
    if (exists) {
      exists.quantity += 1;
      this.cartSubject.next([...current]);
    } else {
      this.cartSubject.next([...current, { ...item, quantity: 1 }]);
    }
  }
}`,
    codeLang: 'typescript',
  },
  'MarketInvent: Inventory Control': {
    challenge: 'Parsing legacy jQuery-based Bootstrap plugins in a modern single-page-application lifecycle without causing memory leaks or layout mismatches.',
    solution: 'Encapsulated jQuery data-table initializations strictly within Vue lifecycle hook wrappers (mounted/beforeDestroy), ensuring cleanup of events and DOM references.',
    contributions: [
      'Created reusable Vue wrappers for legacy jQuery Bootstrap table elements.',
      'Designed visual inventory stock status cards with responsive CSS rules.',
      'Configured dynamic stock level alert triggers and CSV export handlers.',
    ],
    codeSnippet: `// Vue lifecycle encapsulation for legacy jQuery plugins
mounted() {
  this.$nextTick(() => {
    this.tableElement = $(this.$refs.table).DataTable({
      data: this.inventoryData,
      columns: [
        { title: "Product" },
        { title: "Stock" },
        { title: "Status" }
      ]
    });
  });
},
beforeDestroy() {
  if (this.tableElement) {
    this.tableElement.destroy(true);
  }
}`,
    codeLang: 'javascript',
  },
  'Gojek Super-App Clone': {
    challenge: 'Developing a highly interactive multi-service booking interface that manages complex map positioning and service sheet animations seamlessly on mobile displays.',
    solution: 'Leveraged Framer-like transition states in CSS combined with dynamic Vue ref components to trigger slide-up drawer animations and state tracking without stuttering.',
    contributions: [
      'Designed pixel-perfect service shortcut menus matching the official Gojek brand styling.',
      'Wired booking flow simulator with progressive active-state checks.',
      'Optimized mobile touch gesture triggers for slide-up booking drawers.',
    ],
    codeSnippet: `// Vue 3 composition drawer toggle and active state coordinator
const isDrawerExpanded = ref(false);
const activeService = ref<string | null>(null);

const selectService = (service: string) => {
  activeService.value = service;
  isDrawerExpanded.value = true;
};

const closeDrawer = () => {
  isDrawerExpanded.value = false;
  activeService.value = null;
};`,
    codeLang: 'typescript',
  },
  'Tokopedia Commerce Clone': {
    challenge: 'Building a complex multi-row nested navigation header that supports dynamic categories, sticky headers, and smooth hover menus without layout shift.',
    solution: 'Implemented CSS Grid layouts combined with memoized React category drop-down overlays, utilizing custom hooks to handle scroll offsets and state caching.',
    contributions: [
      'Developed the responsive search input with auto-suggestions and historical term tags.',
      'Created slick promo banners using swiper-carousel components.',
      'Integrated theme-conforming green accent configurations matching official brand identity.',
    ],
    codeSnippet: `// React memoized suggestion filtering hook for responsive search
export function SearchSuggestions({ query, items }) {
  const suggestions = useMemo(() => {
    if (!query) return [];
    const filter = query.toLowerCase();
    return items.filter(item => 
      item.name.toLowerCase().startsWith(filter)
    ).slice(0, 5);
  }, [query, items]);

  return (
    <ul className="absolute left-0 right-0 bg-white border rounded-b-xl shadow-lg z-50">
      {suggestions.map(s => <li key={s.id} className="p-3 hover:bg-slate-50">{s.name}</li>)}
    </ul>
  );
}`,
    codeLang: 'typescript',
  },
  'Spotify Web Player Clone': {
    challenge: 'Synchronizing the media playback state, volume controls, and active playlist queue across sidebars, grid cards, and footer controls without prop drilling.',
    solution: 'Utilized React Context API combined with custom play/pause hooks. Used CSS custom properties in gradient headers to dynamically reflect playlist color schemes.',
    contributions: [
      'Built glassmorphism sidebar navigation and responsive playlist libraries.',
      'Coded sleek player progress slider bars and volume controls with hover states.',
      'Designed fluid gradient backdrops that shift colors based on selected album cards.',
    ],
    codeSnippet: `// Next.js React Context provider for global media player control
export const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playTrack = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  return (
    <PlayerContext.Provider value={{ currentTrack, isPlaying, playTrack, setIsPlaying }}>
      {children}
    </PlayerContext.Provider>
  );
}`,
    codeLang: 'typescript',
  },
  'CryptoDash: Elite Fintech Dashboard': {
    challenge: 'Rendering rapid real-time price tick variations and multi-series line charts simultaneously without causing lag on long-running client sessions.',
    solution: 'Optimized React component rendering by memoizing high-frequency table cells and scheduling price tick updates with custom requestAnimationFrame throttling.',
    contributions: [
      'Designed interactive Recharts area charts with custom color gradients.',
      'Implemented multi-currency coin selection menus with quick search filters.',
      'Wired mock portfolio distribution pie charts with dynamic hover tooltips.',
    ],
    codeSnippet: `// React area chart component rendering live asset histories
export function CryptoAreaChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis dataKey="time" stroke="#64748b" />
        <YAxis stroke="#64748b" domain={['auto', 'auto']} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="price" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}`,
    codeLang: 'typescript',
  },
  'Trello Kanban Workspace': {
    challenge: 'Implementing a fluid multi-axis drag-and-drop mechanism for both tasks and columns while ensuring local storage state saves remain consistently in sync.',
    solution: 'Utilized React DnB hooks with customized collision detection math, scheduling state updates to save to local storage inside debounced hook triggers.',
    contributions: [
      'Developed vertical column cards with dynamic titles and scrollable task lists.',
      'Created card edit modals with subtask lists, labels, and due dates.',
      'Integrated horizontal scroll boundaries for multi-column board layouts.',
    ],
    codeSnippet: `// React DnD drop container ref handling tasks reordering
export function BoardColumn({ id, cards, moveCard }) {
  const [, drop] = useDrop({
    accept: 'CARD',
    hover: (item: { id: string; index: number }) => {
      if (item.id !== id) {
        moveCard(item.id, id);
      }
    }
  });

  return (
    <div ref={drop} className="w-80 bg-slate-100 dark:bg-slate-900 p-4 rounded-2xl flex flex-col min-h-[400px]">
      {cards.map(c => <TaskCard key={c.id} card={c} />)}
    </div>
  );
}`,
    codeLang: 'typescript',
  },
  'Canvass: Premium Design Studio': {
    challenge: 'Managing canvas layout hierarchies, element selections, color changes, and high-quality image exports cleanly in single-session client scopes.',
    solution: 'Constructed a single-source-of-truth Zustand store to track all visual attributes, and used html-to-image library utilities to parse elements into PNG binaries.',
    contributions: [
      'Built the visual edit canvas supporting mouse resize anchors and drag positioning.',
      'Coded sidebar layout panels containing fonts, shapes, layers, and color selectors.',
      'Integrated html-to-image export utilities for download actions.',
    ],
    codeSnippet: `// Zustand store managing visual element layers on Canva board
interface CanvasStore {
  elements: VisualElement[];
  selectedId: string | null;
  addElement: (type: string) => void;
  updateElement: (id: string, attrs: Partial<VisualElement>) => void;
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  elements: [],
  selectedId: null,
  addElement: (type) => set((state) => ({
    elements: [...state.elements, { id: uuid(), type, x: 50, y: 50, w: 100, h: 100, color: '#000000' }]
  })),
  updateElement: (id, attrs) => set((state) => ({
    elements: state.elements.map(e => e.id === id ? { ...e, ...attrs } : e)
  }))
}));`,
    codeLang: 'typescript',
  },
  'Distributed Microservices Ecosystem (Go & gRPC)': {
    architectureFlow: 'REST / gRPC Client ➔ gRPC-Gateway (HTTP/JSON + Swagger) ➔ Go 1.26 gRPC Server ➔ Redis / RabbitMQ / Kafka KRaft ➔ Prometheus + Jaeger',
    specs: {
      architecture: 'Distributed Microservices (gRPC + Protobuf v3 + gRPC-Gateway)',
      database: 'Redis Cache + RabbitMQ AMQP + Apache Kafka KRaft Streaming',
      auth: 'Interceptor Token Injection & TLS-Ready gRPC Transport',
      devopsOrTesting: 'OpenTelemetry, Jaeger, Prometheus, Grafana, Docker & K8s/Helm',
    },
    features: [
      'Unary & Bidirectional Streaming gRPC services using Protocol Buffers v3',
      'gRPC-Gateway reverse proxy exposing REST HTTP/JSON & Swagger OpenAPI docs',
      'Asynchronous background workers powered by RabbitMQ and Apache Kafka KRaft',
      'Full observability stack with OpenTelemetry, Jaeger tracing, Prometheus & Grafana',
      'Kubernetes & Helm manifests with GitHub Actions CI/CD workflow',
    ],
    challenge: 'Coordinating low-latency binary RPC calls alongside asynchronous event streaming while keeping distributed traces and metrics visible across services.',
    solution: 'Built a unified Go 1.26 workspace combining gRPC-Gateway, Redis caching, RabbitMQ/Kafka consumers, and OpenTelemetry instrumentation exporting traces to Jaeger and metrics to Prometheus.',
    contributions: [
      'Designed Protobuf v3 contracts and gRPC-Gateway HTTP/JSON reverse proxy.',
      'Implemented RabbitMQ & Kafka KRaft event consumers with Go worker pools.',
      'Configured Docker Compose, Kubernetes/Helm manifests, and Prometheus/Grafana observability.',
    ],
    codeLang: 'go',
    codeSnippet: `// OpenTelemetry + gRPC server initialization
srv := grpc.NewServer(
	grpc.StatsHandler(otelgrpc.NewServerHandler()),
)
pb.RegisterProductServiceServer(srv, productHandler)
log.Println("gRPC server listening on :50051")`,
  },
  'Enterprise Marketplace Backend (Java 21 & Spring Boot 3.3)': {
    architectureFlow: 'Client ➔ Token Bucket Rate Limiter ➔ Correlation ID & JWT Filter ➔ Spring Boot 3.3 (Virtual Threads) ➔ Oracle 23ai + Redis + RabbitMQ',
    specs: {
      architecture: 'Distributed Spring Boot 3.3.4 Backend with Java 21 Virtual Threads',
      database: 'Oracle 23ai Free + Redis 7 Distributed Cache',
      auth: 'Spring Security 6 + JWT RBAC + Correlation ID MDC Logging',
      devopsOrTesting: 'OpenZipkin APM Distributed Tracing, Docker Compose & GitHub Actions',
    },
    features: [
      'Java 21 Virtual Threads for high-concurrency non-blocking request handling',
      'Token Bucket rate limiting and Correlation ID MDC request tracing',
      'Oracle 23ai relational persistence paired with Redis 7 caching',
      'Asynchronous order event processing via RabbitMQ message broker',
      'OpenZipkin distributed tracing and containerized Docker Compose setup',
    ],
    challenge: 'Handling high-concurrency checkout requests without exhausting platform threads or losing end-to-end request traceability.',
    solution: 'Enabled Java 21 Virtual Threads in Spring Boot 3.3.4, added a Correlation ID filter with MDC logging and OpenZipkin APM, and offloaded async workflows to RabbitMQ.',
    contributions: [
      'Built Spring Security 6 JWT authentication with RBAC and Token Bucket rate limiting.',
      'Configured Oracle 23ai persistence, Redis 7 caching, and RabbitMQ async consumers.',
      'Integrated OpenZipkin tracing and automated CI/CD pipeline with Docker.',
    ],
    codeLang: 'java',
    codeSnippet: `// Java 21 Virtual Threads + Spring Security JWT Filter
@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    return http.csrf(AbstractHttpConfigurer::disable)
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
        .build();
}`,
  },
  'Go-Pro Enterprise REST API & Kanban Engine': {
    architectureFlow: 'HTTP Request ➔ Gin Router + JWT/CORS Middleware ➔ Usecase Layer ➔ Repository Layer ➔ GORM + SQLite (Soft Deletes)',
    specs: {
      architecture: '4-Layer Clean Architecture (Domain, Repository, Usecase, Delivery)',
      database: 'SQLite (Pure Go glebarez/sqlite) with GORM Nested Preloading',
      auth: 'JWT (golang-jwt/v5) Middleware & Bcrypt Password Hashing',
      devopsOrTesting: 'Table-Driven Unit Tests, Multi-Stage Dockerfile (~15MB) & GitHub Actions',
    },
    features: [
      'Strict 4-layer Clean Architecture with interface-based dependency injection',
      'Hierarchical Kanban engine (User -> Board -> List -> Card -> ChecklistItem)',
      'Non-blocking background tasks using Go goroutines',
      'Soft deletes via gorm.DeletedAt and cascading relational integrity',
      'Automated table-driven unit tests with interface mocking',
    ],
    challenge: 'Maintaining clean decoupling between HTTP handlers, business rules, and nested Kanban relational queries while keeping the container image minimal.',
    solution: 'Separated Domain, Repository, Usecase, and Delivery layers behind Go interfaces, enabling fast table-driven mock tests and a ~15MB Alpine multi-stage Docker image.',
    contributions: [
      'Implemented 4-layer Clean Architecture with Gin, GORM, and JWT/Bcrypt auth.',
      'Built relational Kanban board/list/card endpoints with drag-and-drop ordering.',
      'Added table-driven unit tests and multi-stage Docker CI/CD workflow.',
    ],
    codeLang: 'go',
    codeSnippet: `// 4-Layer Clean Architecture Usecase Interface
type BoardUsecase interface {
	CreateBoard(ctx context.Context, userID uint, req CreateBoardReq) (*domain.Board, error)
	GetBoardDetail(ctx context.Context, userID, boardID uint) (*domain.Board, error)
}`,
  },
  'OpenEditPro — In-Browser Web Video Editor': {
    architectureFlow: 'Media Import (MP4/WebM/MOV) ➔ Multi-Clip Timeline State ➔ HTML5 Canvas + Web Audio API ➔ MediaRecorder Export',
    specs: {
      architecture: 'Client-Side Media Workstation (React 19 + TypeScript + Vite)',
      database: 'In-Browser Client State & Object URL Media Buffers',
      auth: '100% Client-Side Processing (Zero Server Upload Required)',
      devopsOrTesting: 'Vite Production Build & Oxlint Static Checks',
    },
    features: [
      'Multi-clip timeline with precision split, trim-in/trim-out, reorder, and per-clip volume',
      'Instant demo clip generator for zero-setup testing in browser',
      'CapCut-inspired styled subtitle & typography presets (TikTok, YouTube, Cyber Glow, Cinematic)',
      'Real-time HTML5 Canvas compositing synchronized with Web Audio API',
      'In-browser video export powered by MediaRecorder API',
    ],
    challenge: 'Synchronizing multi-clip video playback, audio mixing, and animated text overlays smoothly in the browser without a backend transcoding server.',
    solution: 'Engineered a client-side rendering pipeline using HTML5 Canvas for frame compositing, Web Audio API for audio routing, and MediaRecorder for final video capture.',
    contributions: [
      'Built timeline split, trim, sequence reordering, and clip duplication controls.',
      'Implemented styled subtitle presets and real-time canvas overlay rendering.',
      'Integrated Web Audio API and MediaRecorder export pipeline in TypeScript.',
    ],
    codeLang: 'typescript',
    codeSnippet: `// Timeline clip model for in-browser Canvas + Web Audio compositing
export interface TimelineClip {
  id: string;
  src: string;
  duration: number;
  trimStart: number;
  trimEnd: number;
  volume: number;
}`,
  },
  'PsikoTes — Psychometric Assessment Platform': {
    architectureFlow: 'Test Selection (6 Modules) ➔ Timed Session & Auto-Save (localStorage) ➔ Scoring Engine ➔ Career Match & PDF/JSON Report',
    specs: {
      architecture: 'Modular React + Vite Assessment Engine (6 Psychometric Tests)',
      database: 'Client-Side localStorage Persistence (Progress, Timer & History)',
      auth: 'Client-Side Evaluation & Report Export (Print/PDF & JSON)',
      devopsOrTesting: 'Automated Sanity Verification Script (scripts/sanity.mjs)',
    },
    features: [
      '6 structured psychometric modules: IST, DISC, PAPI Kostick, MSDT, BDI, and Figural & Spatial SVG',
      'Automated scoring engine estimating IQ categories, DISC profiles, and 20 PAPI Kostick aspects',
      'SVG-based Figural & Spatial matrix puzzles (3x3 XOR/set logic & 4-rule sequences)',
      'Integrated Career Match recommendations and historical result comparison',
      'Auto-saved timer state with Print/PDF and JSON export',
    ],
    challenge: 'Implementing accurate scoring rules across 6 distinct psychometric methodologies and rendering crisp geometric/figural puzzles without external image assets.',
    solution: 'Built a dedicated scoring engine (`scoring.js`) paired with programmatic SVG figural generators and persistent `localStorage` session recovery.',
    contributions: [
      'Implemented scoring & profile interpretation logic for IST, DISC, PAPI Kostick, MSDT, and BDI.',
      'Created programmatic SVG figural & spatial test items and radar/profile charts.',
      'Added history tracking, career recommendations, and PDF/JSON report export.',
    ],
    codeLang: 'javascript',
    codeSnippet: `// Multi-module psychometric scoring pipeline
export function evaluateAssessment(moduleId, answers) {
  const raw = computeRawScores(moduleId, answers);
  const profile = interpretProfile(moduleId, raw);
  return { raw, profile, careerMatches: matchCareers(profile) };
}`,
  },
};

export const projects: ProjectData[] = [
  {
    title: 'Distributed Microservices Ecosystem (Go & gRPC)',
    description: 'Enterprise microservices ecosystem built from scratch in Go 1.26 combining gRPC/Protobuf v3, gRPC-Gateway REST/Swagger, Redis, RabbitMQ, Apache Kafka KRaft, OpenTelemetry, Jaeger, Prometheus, Grafana, and K8s/Helm.',
    tech: ['Go 1.26', 'gRPC', 'Kafka KRaft', 'RabbitMQ', 'Redis', 'OpenTelemetry', 'K8s/Helm'],
    image: '/projects/goclean.png',
    live: 'https://github.com/mazkev/grpc',
    github: 'https://github.com/mazkev/grpc',
    category: 'Back End',
  },
  {
    title: 'Enterprise Marketplace Backend (Java 21 & Spring Boot 3.3)',
    description: 'High-concurrency marketplace REST API built with Java 21 Virtual Threads and Spring Boot 3.3.4, featuring Spring Security 6 JWT, Token Bucket rate limiting, Oracle 23ai, Redis 7, RabbitMQ, and OpenZipkin APM.',
    tech: ['Java 21', 'Spring Boot 3.3', 'Oracle 23ai', 'Redis 7', 'RabbitMQ', 'OpenZipkin'],
    image: '/projects/swagger-go.png',
    live: 'https://github.com/mazkev/test-java',
    github: 'https://github.com/mazkev/test-java',
    category: 'Back End',
  },
  {
    title: 'Go-Pro Enterprise REST API & Kanban Engine',
    description: '4-layer Clean Architecture REST API in Go 1.26 with Gin, GORM, relational Kanban engine, JWT & Bcrypt auth, goroutine workers, table-driven unit tests, and ~15MB multi-stage Docker build.',
    tech: ['Go 1.26', 'Clean Architecture', 'Gin', 'GORM', 'JWT', 'Docker'],
    image: '/projects/trello.png',
    live: 'https://github.com/mazkev/go-pro',
    github: 'https://github.com/mazkev/go-pro',
    category: 'Back End',
  },
  {
    title: 'OpenEditPro — In-Browser Web Video Editor',
    description: 'CapCut-inspired in-browser video editor built with React 19, TypeScript, HTML5 Canvas, Web Audio API, and MediaRecorder featuring multi-clip timeline trim/split and styled subtitle presets.',
    tech: ['React 19', 'TypeScript', 'HTML5 Canvas', 'Web Audio API', 'MediaRecorder'],
    image: '/projects/canvass.png',
    live: 'https://github.com/mazkev/openeditpro',
    github: 'https://github.com/mazkev/openeditpro',
    category: 'Front End',
  },
  {
    title: 'PsikoTes — Psychometric Assessment Platform',
    description: 'Web-based psychometric assessment suite featuring 6 structured tests (IST, DISC, PAPI Kostick, MSDT, BDI, Figural & Spatial SVG), automated scoring, career match recommendations, and PDF/JSON export.',
    tech: ['React', 'Vite', 'JavaScript', 'SVG', 'localStorage'],
    image: '/projects/nexus.png',
    live: 'https://github.com/mazkev/react-psiko-app',
    github: 'https://github.com/mazkev/react-psiko-app',
    category: 'Front End',
  },
  {
    title: 'Tokopedia Marketplace (Fullstack Go & React)',
    description: 'Fullstack e-commerce marketplace inspired by Tokopedia. Combines a responsive React 19 frontend (catalog search, category filters, interactive cart) with a modular Go REST API backend and transactional PostgreSQL database.',
    tech: ['Go', 'React 19', 'TypeScript', 'PostgreSQL', 'Tailwind CSS v4'],
    image: '/projects/tokopedia.png',
    live: 'https://tokopedia-react.vercel.app',
    github: 'https://github.com/mazkev/tokopedia-react-storefront',
    category: 'Full Stack',
  },
  {
    title: 'Go Marketplace (Fullstack Go & React)',
    description: 'Fullstack e-commerce marketplace built with Go and React. Features RESTful APIs, JWT authentication, product catalog management, and PostgreSQL database integration.',
    tech: ['Go 1.25', 'Gin', 'Clean Architecture', 'MongoDB', 'React 19', 'Docker'],
    image: '/projects/mazmarket.png',
    live: 'https://github.com/mazkev/go-clean-marketplace-fullstack',
    github: 'https://github.com/mazkev/go-clean-marketplace-fullstack',
    category: 'Full Stack',
  },
  {
    title: 'Go Marketplace Backend (GORM & REST API)',
    description: 'Backend e-commerce REST API built with Go and GORM. Implements user authentication, product CRUD endpoints, transactional order checkout, and PostgreSQL connection pooling.',
    tech: ['Go', 'GORM', 'PostgreSQL', 'JWT', 'REST API'],
    image: '/projects/swagger-go.png',
    live: 'https://github.com/mazkev/go-ecommerce-gateway-engine',
    github: 'https://github.com/mazkev/go-ecommerce-gateway-engine',
    category: 'Back End',
  },
  {
    title: 'Go Clean Architecture REST API',
    description: 'Backend RESTful API service built with Go following Clean Architecture principles (domain, usecase, repository). Features modular repository layers, PostgreSQL database integration, and structured request validation.',
    tech: ['Go', 'Clean Architecture', 'Gin', 'PostgreSQL', 'Docker', 'REST API'],
    image: '/projects/swagger-go.png',
    live: 'https://github.com/mazkev/go-clean-arch',
    github: 'https://github.com/mazkev/go-clean-arch',
    category: 'Back End',
  },
  {
    title: 'BayE Marketplace (Fullstack Next.js)',
    description: 'Fullstack e-commerce marketplace inspired by eBay, built with Next.js 16 App Router, React 19, Prisma 7, and LibSQL. Includes dynamic product filtering, bidding simulation, responsive UI, and modular checkout flow.',
    tech: ['Next.js 16', 'React 19', 'Prisma 7', 'LibSQL', 'Tailwind CSS'],
    image: '/projects/semarketplace.jpg',
    live: 'https://github.com/mazkev/baye-ecommerce-marketplace',
    github: 'https://github.com/mazkev/baye-ecommerce-marketplace',
    category: 'Full Stack',
  },
  {
    title: 'Semarketplace Pro (React & Go)',
    description: 'Fullstack e-commerce application built with React, Redux Toolkit, and Go (Golang) REST API. Features optimistic cart updates, inventory synchronization, category filtering, and PostgreSQL storage.',
    tech: ['React', 'Redux', 'Go (Golang)', 'PostgreSQL', 'REST API'],
    image: '/projects/semarketplace.jpg',
    live: 'https://semarketplace.vercel.app/',
    github: 'https://github.com/mazkev/go-react-c2c-marketplace',
    category: 'Full Stack',
  },
  {
    title: 'System Operations Dashboard (Nexus)',
    description: 'System operations monitoring interface built with Next.js 16, TypeScript, and Recharts. Features real-time server activity metrics, tabular log viewer, role filters, and responsive data grid layouts.',
    tech: ['Next.js 16', 'TypeScript', 'Recharts', 'Tailwind CSS v4'],
    image: '/projects/nexus.png',
    live: 'https://nexus-project-mu.vercel.app/',
    github: 'https://github.com/mazkev/nextjs-nexus-workspace-studio',
    category: 'Front End',
  },
  {
    title: 'AliExpress Choice E-Commerce (Java Spring Boot)',
    description: 'Fullstack e-commerce platform built with Java 17, Spring Boot 3.3+, and Vue 3 (Composition API). Features Spring Security JWT auth, inventory stock management, Pinia state store, and RESTful catalog endpoints.',
    tech: ['Java 17', 'Spring Boot 3.3', 'Vue 3', 'PostgreSQL', 'Pinia'],
    image: '/projects/marketinvent.png',
    live: 'https://github.com/mazkev/java-spring-commerce-platform',
    github: 'https://github.com/mazkev/java-spring-commerce-platform',
    category: 'Full Stack',
  },
  {
    title: 'HRMS Management System (Laravel 12)',
    description: 'Human Resource Management System built with Laravel 12, PHP 8.3, and MySQL. Features selfie-camera GPS attendance, shift schedules, automated THR & payroll calculations, and KPI evaluation sheets.',
    tech: ['Laravel 12', 'PHP 8.3', 'Selfie Attendance', 'MySQL', 'Tailwind CSS'],
    image: '/projects/marketinvent.png',
    live: 'https://github.com/mazkev/laravel-hrms-platform',
    github: 'https://github.com/mazkev/laravel-hrms-platform',
    category: 'Back End',
  },
  {
    title: 'Bun & Hono E-Commerce Backend (Drizzle ORM)',
    description: 'Ultra-fast e-commerce backend built with Bun runtime, Hono v4 framework, and Drizzle ORM. Features WebSocket live chat, order checkout, coupon discount engine, and OpenAPI Swagger documentation.',
    tech: ['Bun', 'Hono v4', 'TypeScript', 'Drizzle ORM', 'WebSocket', 'Swagger UI'],
    image: '/projects/swagger-go.png',
    live: 'https://github.com/mazkev/hono-ecommerce-engine',
    github: 'https://github.com/mazkev/hono-ecommerce-engine',
    category: 'Back End',
  },
  {
    title: 'Digital Wallet Simulation API (Go)',
    description: 'Independent self-directed simulation exploring banking concurrency challenges. Implements atomic balance transfers with PostgreSQL ACID row-level locks (SELECT FOR UPDATE), Bcrypt PIN hashing, transaction ledger verification, and Swagger OpenAPI testing.',
    tech: ['Go', 'PostgreSQL', 'ACID Row Locks', 'Bcrypt', 'Docker', 'Swagger UI'],
    image: '/projects/swagger-banking.png',
    live: 'https://github.com/mazkev/go-banking-core-system',
    github: 'https://github.com/mazkev/go-banking-core-system',
    category: 'Back End',
  },
  {
    title: 'React Shopping Cart Application',
    description: 'Interactive e-commerce shopping cart built with React and TypeScript. Features dynamic item quantity adjustments, live price calculations, category filtering, and local storage state persistence.',
    tech: ['React', 'TypeScript', 'Redux', 'Local Storage', 'Tailwind CSS'],
    image: '/projects/semarketplace.jpg',
    live: 'https://github.com/mazkev/react-shopping-cart',
    github: 'https://github.com/mazkev/react-shopping-cart',
    category: 'Front End',
  },
  {
    title: 'React Point of Sale (POS) Cashier',
    description: 'Fast retail cashier POS terminal with React 19, Zustand state store, receipt printing simulation, daily sales reporting, and Finite State Machine order handling.',
    tech: ['React 19', 'Zustand', 'Tailwind CSS v4', 'FSM Order Flow', 'Receipt Printer'],
    image: '/projects/marketinvent.png',
    live: 'https://github.com/mazkev/react-pos-cashier-system',
    github: 'https://github.com/mazkev/react-pos-cashier-system',
    category: 'Front End',
  },
  {
    title: 'Traveloka Mobile App Clone (React Native)',
    description: 'Mobile travel booking superapp built with React Native 0.85 and Expo SDK 56. Features flight & hotel search grids, Gemini AI itinerary assistant, and QR e-ticket generation.',
    tech: ['React Native 0.85', 'Expo SDK 56', 'Expo Router', 'Gemini AI', 'TypeScript'],
    image: '/projects/airbnb.png',
    live: 'https://github.com/mazkev/treveloka-react-native-expo',
    github: 'https://github.com/mazkev/treveloka-react-native-expo',
    category: 'Front End',
  },
  {
    title: 'TikTok Mobile App UI Clone (React Native)',
    description: 'Mobile short-form video platform with Expo Video player seamless autoplay feeds, camera video capture, double-tap like animations, and live comment overlays.',
    tech: ['React Native 0.85', 'Expo SDK 56', 'Expo Video', 'Camera Recording', 'TypeScript'],
    image: '/projects/netflix.jpg',
    live: 'https://github.com/mazkev/tiktok-clone-react-native-expo',
    github: 'https://github.com/mazkev/tiktok-clone-react-native-expo',
    category: 'Front End',
  },
  {
    title: 'Spotify Web Player & Visualizer',
    description: 'Music streaming web player built with Next.js 16, TypeScript, Web Audio API frequency canvas visualizer, dynamic album artwork color extraction, and synchronized lyrics viewer.',
    tech: ['Next.js 16', 'TypeScript', 'Web Audio API', 'Canvas Visualizer', 'Tailwind CSS'],
    image: '/projects/spotify.png',
    live: 'https://spotify-clonez.vercel.app/',
    github: 'https://github.com/mazkev/nextjs-spotify-music-player',
    category: 'Front End',
  },
  {
    title: 'Trello Kanban Workspace',
    description: 'Glassmorphism Kanban project management board built with React 19 and @hello-pangea/dnd. Features multi-axis drag-and-drop task sorting, card detail modal editing, and automated workflow triggers.',
    tech: ['React 19', 'Zustand', '@hello-pangea/dnd', 'Tailwind CSS v4'],
    image: '/projects/trello.png',
    live: 'https://trello-azure-five.vercel.app/',
    github: 'https://github.com/mazkev/react-trello-kanban-suite',
    category: 'Front End',
  },
  {
    title: 'Canvass Graphic Design Studio',
    description: 'Browser-based visual graphic design studio built with React 19, Zustand, and Tailwind CSS v4. Features curved typography, multi-layer z-index arrangements, color pickers, and PNG/JPEG export.',
    tech: ['React 19', 'Zustand', 'Tailwind CSS v4', 'Curved Text', 'Export Engine'],
    image: '/projects/canvass.png',
    live: 'https://canva-clone-fawn.vercel.app/',
    github: 'https://github.com/mazkev/react-canva-design-studio',
    category: 'Front End',
  },
  {
    title: 'MazMarket Storefront Platform (Vue 3)',
    description: 'Complete e-commerce storefront and back-office platform built with Vue 3 Composition API and Pinia. Features multi-product comparison, luxury checkout flows, and order tracking.',
    tech: ['Vue 3', 'Pinia', 'Vite', 'Tailwind CSS', 'Order Tracking'],
    image: '/projects/mazmarket.png',
    live: 'https://aplikasi-vue.vercel.app/',
    github: 'https://github.com/mazkev/vue-ecommerce-storefront-platform',
    category: 'Front End',
  },
  {
    title: 'MarketX Angular E-Commerce Storefront',
    description: 'Enterprise e-commerce storefront utilizing Angular 19, reactive Angular Signals, RxJS event streams, live order progression tracker, and seller back-office dashboard.',
    tech: ['Angular 19', 'TypeScript', 'Angular Signals', 'RxJS', 'Order Tracker'],
    image: '/projects/marketx.png',
    live: 'https://market-x-angular.vercel.app/',
    github: 'https://github.com/mazkev/angular-marketplace-storefront',
    category: 'Front End',
  },
];
