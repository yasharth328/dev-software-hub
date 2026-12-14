import type { Software, SoftwareVersion, SoftwareWithVersions, Category, SearchFilters, PaginatedResponse } from '../types';

const MOCK_SOFTWARE: Software[] = [
  {
    id: '1',
    name: 'React',
    slug: 'react',
    description: 'A JavaScript library for building user interfaces',
    longDescription: 'React makes it painless to create interactive UIs. Design simple views for each state in your application, and React will efficiently update and render just the right components when your data changes. Component-based, declarative, and learn once write anywhere.',
    category: 'FE',
    tags: ['ui', 'library', 'component-based', 'virtual-dom', 'hooks'],
    website: 'https://react.dev',
    repository: 'https://github.com/facebook/react',
    license: 'MIT',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/react/react.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
    isActive: true,
  },
  {
    id: '2',
    name: 'Vue.js',
    slug: 'vuejs',
    description: 'The Progressive JavaScript Framework',
    longDescription: 'Vue.js is an approachable, performant and versatile framework for building web user interfaces. It builds on top of standard HTML, CSS and JavaScript and provides a declarative and component-based programming model.',
    category: 'FE',
    tags: ['framework', 'progressive', 'composition-api', 'reactivity'],
    website: 'https://vuejs.org',
    repository: 'https://github.com/vuejs/core',
    license: 'MIT',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/vue/vue.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
    isActive: true,
  },
  {
    id: '3',
    name: 'Next.js',
    slug: 'nextjs',
    description: 'React framework for production',
    longDescription: 'Next.js gives you the best developer experience with all the features you need for production: hybrid static & server rendering, TypeScript support, smart bundling, route pre-fetching, and more. No config needed.',
    category: 'FE',
    tags: ['framework', 'ssr', 'ssg', 'react', 'fullstack'],
    website: 'https://nextjs.org',
    repository: 'https://github.com/vercel/next.js',
    license: 'MIT',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/nextjs/nextjs.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: '4',
    name: 'Svelte',
    slug: 'svelte',
    description: 'Cybernetically enhanced web apps',
    longDescription: 'Svelte is a radical new approach to building user interfaces. Whereas traditional frameworks like React and Vue do the bulk of their work in the browser, Svelte shifts that work into a compile step that happens when you build your app.',
    category: 'FE',
    tags: ['framework', 'compiler', 'no-virtual-dom', 'reactive'],
    website: 'https://svelte.dev',
    repository: 'https://github.com/sveltejs/svelte',
    license: 'MIT',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/svelte/svelte.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
    isActive: true,
  },
  {
    id: '5',
    name: 'Node.js',
    slug: 'nodejs',
    description: 'JavaScript runtime built on Chrome V8 engine',
    longDescription: 'Node.js is an open-source, cross-platform JavaScript runtime environment that runs on Chrome V8 engine and executes JavaScript code outside a web browser. Event-driven, non-blocking I/O model makes it lightweight and efficient.',
    category: 'BE',
    tags: ['runtime', 'server-side', 'event-driven', 'npm', 'javascript'],
    website: 'https://nodejs.org',
    repository: 'https://github.com/nodejs/node',
    license: 'MIT',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/nodejs/nodejs.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    isActive: true,
  },
  {
    id: '6',
    name: 'Express.js',
    slug: 'expressjs',
    description: 'Fast, unopinionated, minimalist web framework for Node.js',
    longDescription: 'Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. With a myriad of HTTP utility methods and middleware at your disposal, creating a robust API is quick and easy.',
    category: 'BE',
    tags: ['framework', 'minimalist', 'routing', 'middleware', 'api'],
    website: 'https://expressjs.com',
    repository: 'https://github.com/expressjs/express',
    license: 'MIT',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/express/express.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-12-15T00:00:00Z',
    isActive: true,
  },
  {
    id: '7',
    name: 'Fastify',
    slug: 'fastify',
    description: 'Fast and low overhead web framework for Node.js',
    longDescription: 'Fastify is a web framework highly focused on providing the best developer experience with the least overhead and a powerful plugin architecture. It is inspired by Hapi and Express and as far as we know, it is one of the fastest web frameworks in town.',
    category: 'BE',
    tags: ['framework', 'fast', 'schema-based', 'plugins', 'typescript'],
    website: 'https://www.fastify.io',
    repository: 'https://github.com/fastify/fastify',
    license: 'MIT',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/fastify/fastify.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-12T00:00:00Z',
    isActive: true,
  },
  {
    id: '8',
    name: 'NestJS',
    slug: 'nestjs',
    description: 'Progressive Node.js framework for building efficient, scalable server-side applications',
    longDescription: 'NestJS is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with and fully supports TypeScript, and combines elements of OOP, FP, and FRP.',
    category: 'BE',
    tags: ['framework', 'typescript', 'decorators', 'dependency-injection', 'modular'],
    website: 'https://nestjs.com',
    repository: 'https://github.com/nestjs/nest',
    license: 'MIT',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/nestjs/nestjs.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-18T00:00:00Z',
    isActive: true,
  },
  {
    id: '9',
    name: 'PostgreSQL',
    slug: 'postgresql',
    description: 'Advanced open source relational database',
    longDescription: 'PostgreSQL is a powerful, open source object-relational database system with over 35 years of active development that has earned it a strong reputation for reliability, feature robustness, and performance.',
    category: 'DB',
    tags: ['relational', 'sql', 'acid', 'extensible', 'open-source'],
    website: 'https://www.postgresql.org',
    repository: 'https://github.com/postgres/postgres',
    license: 'PostgreSQL License',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/postgresql/postgresql.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
    isActive: true,
  },
  {
    id: '10',
    name: 'MySQL',
    slug: 'mysql',
    description: 'World\'s most popular open source database',
    longDescription: 'MySQL is the world\'s most popular open source database. With its proven performance, reliability, and ease-of-use, MySQL has become the leading database choice for web-based applications.',
    category: 'DB',
    tags: ['relational', 'sql', 'open-source', 'replication', 'clustering'],
    website: 'https://www.mysql.com',
    repository: 'https://github.com/mysql/mysql-server',
    license: 'GPL-2.0',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/mysql/mysql.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-28T00:00:00Z',
    isActive: true,
  },
  {
    id: '11',
    name: 'MongoDB',
    slug: 'mongodb',
    description: 'Document database with scalability and flexibility',
    longDescription: 'MongoDB is a source-available cross-platform document-oriented database program. Classified as a NoSQL database program, MongoDB uses JSON-like documents with optional schemas.',
    category: 'DB',
    tags: ['nosql', 'document', 'scalable', 'flexible-schema', 'aggregation'],
    website: 'https://www.mongodb.com',
    repository: 'https://github.com/mongodb/mongo',
    license: 'SSPL-1.0',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/mongodb/mongodb.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-22T00:00:00Z',
    isActive: true,
  },
  {
    id: '12',
    name: 'Redis',
    slug: 'redis',
    description: 'In-memory data structure store',
    longDescription: 'Redis is an open source, in-memory data structure store, used as a database, cache, and message broker. It supports data structures such as strings, hashes, lists, sets, sorted sets with range queries, bitmaps, hyperloglogs, and geospatial indexes.',
    category: 'DB',
    tags: ['key-value', 'cache', 'in-memory', 'pub-sub', 'streams'],
    website: 'https://redis.io',
    repository: 'https://github.com/redis/redis',
    license: 'BSD-3-Clause',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/redis/redis.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z',
    isActive: true,
  },
  {
    id: '13',
    name: 'Docker',
    slug: 'docker',
    description: 'Platform for developing, shipping, and running applications in containers',
    longDescription: 'Docker enables you to separate your applications from your infrastructure so you can deliver software quickly. Package your application with all its dependencies into a standardized unit for software development.',
    category: 'MIDDLEWARE',
    tags: ['containerization', 'devops', 'deployment', 'images', 'containers'],
    website: 'https://www.docker.com',
    repository: 'https://github.com/docker/docker-ce',
    license: 'Apache-2.0',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/docker/docker.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
    isActive: true,
  },
  {
    id: '14',
    name: 'Kubernetes',
    slug: 'kubernetes',
    description: 'Container orchestration platform',
    longDescription: 'Kubernetes is an open-source system for automating deployment, scaling, and management of containerized applications. It groups containers that make up an application into logical units for easy management and discovery.',
    category: 'MIDDLEWARE',
    tags: ['orchestration', 'containers', 'devops', 'scaling', 'self-healing'],
    website: 'https://kubernetes.io',
    repository: 'https://github.com/kubernetes/kubernetes',
    license: 'Apache-2.0',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/kubernetes/kubernetes.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
    isActive: true,
  },
  {
    id: '15',
    name: 'Apache Kafka',
    slug: 'kafka',
    description: 'Distributed event streaming platform',
    longDescription: 'Apache Kafka is an open-source distributed event streaming platform used by thousands of companies for high-performance data pipelines, streaming analytics, data integration, and mission-critical applications.',
    category: 'MIDDLEWARE',
    tags: ['messaging', 'streaming', 'event-driven', 'distributed', 'high-throughput'],
    website: 'https://kafka.apache.org',
    repository: 'https://github.com/apache/kafka',
    license: 'Apache-2.0',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/kafka/kafka.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
    isActive: true,
  },
  {
    id: '16',
    name: 'NGINX',
    slug: 'nginx',
    description: 'High performance web server and reverse proxy',
    longDescription: 'NGINX is a web server that can also be used as a reverse proxy, load balancer, mail proxy and HTTP cache. It is known for its high performance, stability, rich feature set, simple configuration, and low resource consumption.',
    category: 'MIDDLEWARE',
    tags: ['web-server', 'reverse-proxy', 'load-balancer', 'cache', 'high-performance'],
    website: 'https://nginx.org',
    repository: 'https://github.com/nginx/nginx',
    license: 'BSD-2-Clause',
    logoUrl: 'https://raw.githubusercontent.com/github/explore/main/topics/nginx/nginx.png',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
    isActive: true,
  },
];

const MOCK_VERSIONS: Record<string, SoftwareVersion[]> = {
  '1': [
    { id: 'v1', softwareId: '1', version: '18.2.0', downloadUrl: 'https://github.com/facebook/react/archive/refs/tags/v18.2.0.tar.gz', releaseNotes: 'React 18 with concurrent features, automatic batching, transitions, and new hooks', releaseDate: '2024-01-15T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '12.3 MB', checksum: 'sha256:abc123' },
    { id: 'v2', softwareId: '1', version: '18.1.0', downloadUrl: 'https://github.com/facebook/react/archive/refs/tags/v18.1.0.tar.gz', releaseNotes: 'Bug fixes and performance improvements', releaseDate: '2023-11-20T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '12.1 MB', checksum: 'sha256:def456' },
    { id: 'v3', softwareId: '1', version: '18.0.0', downloadUrl: 'https://github.com/facebook/react/archive/refs/tags/v18.0.0.tar.gz', releaseNotes: 'Major release with concurrent renderer', releaseDate: '2022-03-29T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '11.8 MB', checksum: 'sha256:ghi789' },
  ],
  '2': [
    { id: 'v4', softwareId: '2', version: '3.4.0', downloadUrl: 'https://github.com/vuejs/core/archive/refs/tags/v3.4.0.tar.gz', releaseNotes: 'Vue 3.4 with performance improvements, defineModel, and better TypeScript support', releaseDate: '2024-01-10T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '8.7 MB', checksum: 'sha256:jkl012' },
    { id: 'v5', softwareId: '2', version: '3.3.0', downloadUrl: 'https://github.com/vuejs/core/archive/refs/tags/v3.3.0.tar.gz', releaseNotes: 'Composition API improvements, defineOptions, and better warnings', releaseDate: '2023-10-15T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '8.5 MB', checksum: 'sha256:mno345' },
    { id: 'v6', softwareId: '2', version: '3.2.0', downloadUrl: 'https://github.com/vuejs/core/archive/refs/tags/v3.2.0.tar.gz', releaseNotes: 'Script setup, volar, and performance improvements', releaseDate: '2022-08-05T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '8.2 MB', checksum: 'sha256:pqr678' },
  ],
  '3': [
    { id: 'v7', softwareId: '3', version: '14.1.0', downloadUrl: 'https://github.com/vercel/next.js/archive/refs/tags/v14.1.0.tar.gz', releaseNotes: 'App Router stable, Server Actions, and Turbopack improvements', releaseDate: '2024-01-20T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '45.2 MB', checksum: 'sha256:stu901' },
    { id: 'v8', softwareId: '3', version: '14.0.0', downloadUrl: 'https://github.com/vercel/next.js/archive/refs/tags/v14.0.0.tar.gz', releaseNotes: 'App Router, Server Components, and new metadata API', releaseDate: '2023-10-26T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '44.8 MB', checksum: 'sha256:vwx234' },
  ],
  '4': [
    { id: 'v9', softwareId: '4', version: '4.2.0', downloadUrl: 'https://github.com/sveltejs/svelte/archive/refs/tags/v4.2.0.tar.gz', releaseNotes: 'Improved hydration, better TypeScript, and performance fixes', releaseDate: '2024-01-05T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '6.5 MB', checksum: 'sha256:yza567' },
    { id: 'v10', softwareId: '4', version: '4.1.0', downloadUrl: 'https://github.com/sveltejs/svelte/archive/refs/tags/v4.1.0.tar.gz', releaseNotes: 'Component API changes and deprecations', releaseDate: '2023-11-20T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '6.3 MB', checksum: 'sha256:bcd890' },
  ],
  '5': [
    { id: 'v11', softwareId: '5', version: '20.11.0', downloadUrl: 'https://nodejs.org/dist/v20.11.0/node-v20.11.0.tar.gz', releaseNotes: 'LTS release with V8 12.3, improved test runner, and permissions model', releaseDate: '2024-01-25T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '48.5 MB', checksum: 'sha256:efg123' },
    { id: 'v12', softwareId: '5', version: '20.10.0', downloadUrl: 'https://nodejs.org/dist/v20.10.0/node-v20.10.0.tar.gz', releaseNotes: 'Security updates and V8 12.2', releaseDate: '2023-11-28T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '48.2 MB', checksum: 'sha256:hij456' },
    { id: 'v13', softwareId: '5', version: '20.9.0', downloadUrl: 'https://nodejs.org/dist/v20.9.0/node-v20.9.0.tar.gz', releaseNotes: 'New permission model experimental', releaseDate: '2023-10-18T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '47.9 MB', checksum: 'sha256:klm789' },
  ],
  '6': [
    { id: 'v14', softwareId: '6', version: '4.18.2', downloadUrl: 'https://github.com/expressjs/express/archive/refs/tags/4.18.2.tar.gz', releaseNotes: 'Security fixes and dependency updates', releaseDate: '2023-12-15T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '2.1 MB', checksum: 'sha256:nop012' },
    { id: 'v15', softwareId: '6', version: '4.18.1', downloadUrl: 'https://github.com/expressjs/express/archive/refs/tags/4.18.1.tar.gz', releaseNotes: 'Bug fixes', releaseDate: '2023-08-10T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '2.1 MB', checksum: 'sha256:qrs345' },
  ],
  '7': [
    { id: 'v16', softwareId: '7', version: '4.25.0', downloadUrl: 'https://github.com/fastify/fastify/archive/refs/tags/v4.25.0.tar.gz', releaseNotes: 'Performance improvements and new plugin APIs', releaseDate: '2024-01-12T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '5.8 MB', checksum: 'sha256:tuv678' },
    { id: 'v17', softwareId: '7', version: '4.24.0', downloadUrl: 'https://github.com/fastify/fastify/archive/refs/tags/v4.24.0.tar.gz', releaseNotes: 'Schema validation improvements', releaseDate: '2023-11-05T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '5.7 MB', checksum: 'sha256:wxy901' },
  ],
  '8': [
    { id: 'v18', softwareId: '8', version: '10.3.0', downloadUrl: 'https://github.com/nestjs/nest/archive/refs/tags/v10.3.0.tar.gz', releaseNotes: 'New features and bug fixes', releaseDate: '2024-01-18T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '8.9 MB', checksum: 'sha256:zab234' },
    { id: 'v19', softwareId: '8', version: '10.2.0', downloadUrl: 'https://github.com/nestjs/nest/archive/refs/tags/v10.2.0.tar.gz', releaseNotes: 'Performance improvements', releaseDate: '2023-12-10T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '8.7 MB', checksum: 'sha256:cde567' },
  ],
  '9': [
    { id: 'v20', softwareId: '9', version: '16.2', downloadUrl: 'https://ftp.postgresql.org/pub/source/v16.2/postgresql-16.2.tar.gz', releaseNotes: 'Bug fixes and security improvements', releaseDate: '2024-02-01T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '28.4 MB', checksum: 'sha256:fgh890' },
    { id: 'v21', softwareId: '9', version: '16.1', downloadUrl: 'https://ftp.postgresql.org/pub/source/v16.1/postgresql-16.1.tar.gz', releaseNotes: 'Performance improvements and bug fixes', releaseDate: '2023-11-09T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '28.2 MB', checksum: 'sha256:ijk123' },
    { id: 'v22', softwareId: '9', version: '16.0', downloadUrl: 'https://ftp.postgresql.org/pub/source/v16.0/postgresql-16.0.tar.gz', releaseNotes: 'Major release with logical replication improvements', releaseDate: '2023-09-14T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '28.0 MB', checksum: 'sha256:lmn456' },
  ],
  '10': [
    { id: 'v23', softwareId: '10', version: '8.3.0', downloadUrl: 'https://dev.mysql.com/get/Downloads/MySQL-8.3/mysql-8.3.0.tar.gz', releaseNotes: 'New features, performance improvements, and bug fixes', releaseDate: '2024-01-28T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '512.3 MB', checksum: 'sha256:opq789' },
    { id: 'v24', softwareId: '10', version: '8.2.0', downloadUrl: 'https://dev.mysql.com/get/Downloads/MySQL-8.2/mysql-8.2.0.tar.gz', releaseNotes: 'Performance improvements', releaseDate: '2023-10-25T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '510.1 MB', checksum: 'sha256:rst012' },
  ],
  '11': [
    { id: 'v25', softwareId: '11', version: '7.0.5', downloadUrl: 'https://fastdl.mongodb.org/src/mongodb-src-r7.0.5.tar.gz', releaseNotes: 'Security fixes and bug fixes', releaseDate: '2024-01-22T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '156.7 MB', checksum: 'sha256:uvw345' },
    { id: 'v26', softwareId: '11', version: '7.0.4', downloadUrl: 'https://fastdl.mongodb.org/src/mongodb-src-r7.0.4.tar.gz', releaseNotes: 'Bug fixes', releaseDate: '2023-12-15T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '156.5 MB', checksum: 'sha256:xyz678' },
  ],
  '12': [
    { id: 'v27', softwareId: '12', version: '7.2.4', downloadUrl: 'https://download.redis.io/releases/redis-7.2.4.tar.gz', releaseNotes: 'Bug fixes and security updates', releaseDate: '2024-01-30T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '7.2 MB', checksum: 'sha256:abc901' },
    { id: 'v28', softwareId: '12', version: '7.2.3', downloadUrl: 'https://download.redis.io/releases/redis-7.2.3.tar.gz', releaseNotes: 'Bug fixes', releaseDate: '2023-12-10T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '7.1 MB', checksum: 'sha256:def234' },
    { id: 'v29', softwareId: '12', version: '7.2.0', downloadUrl: 'https://download.redis.io/releases/redis-7.2.0.tar.gz', releaseNotes: 'New features and improvements', releaseDate: '2023-08-01T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '7.0 MB', checksum: 'sha256:ghi567' },
  ],
  '13': [
    { id: 'v30', softwareId: '13', version: '25.0.3', downloadUrl: 'https://github.com/docker/docker-ce/archive/refs/tags/v25.0.3.tar.gz', releaseNotes: 'Bug fixes and security updates', releaseDate: '2024-01-20T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '89.3 MB', checksum: 'sha256:jkl567' },
    { id: 'v31', softwareId: '13', version: '25.0.2', downloadUrl: 'https://github.com/docker/docker-ce/archive/refs/tags/v25.0.2.tar.gz', releaseNotes: 'Bug fixes', releaseDate: '2023-12-10T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '89.1 MB', checksum: 'sha256:mno890' },
  ],
  '14': [
    { id: 'v32', softwareId: '14', version: '1.29.0', downloadUrl: 'https://github.com/kubernetes/kubernetes/archive/refs/tags/v1.29.0.tar.gz', releaseNotes: 'New features, enhancements, and bug fixes', releaseDate: '2024-01-15T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '156.7 MB', checksum: 'sha256:pqr123' },
    { id: 'v33', softwareId: '14', version: '1.28.0', downloadUrl: 'https://github.com/kubernetes/kubernetes/archive/refs/tags/v1.28.0.tar.gz', releaseNotes: 'Sidecar containers, native sidecar support', releaseDate: '2023-08-15T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '155.2 MB', checksum: 'sha256:stu456' },
  ],
  '15': [
    { id: 'v34', softwareId: '15', version: '3.6.0', downloadUrl: 'https://github.com/apache/kafka/archive/refs/tags/3.6.0.tar.gz', releaseNotes: 'KRaft mode improvements, new features', releaseDate: '2024-01-10T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '134.5 MB', checksum: 'sha256:vwx789' },
    { id: 'v35', softwareId: '15', version: '3.5.0', downloadUrl: 'https://github.com/apache/kafka/archive/refs/tags/3.5.0.tar.gz', releaseNotes: 'Performance improvements', releaseDate: '2023-10-20T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '133.8 MB', checksum: 'sha256:yza012' },
  ],
  '16': [
    { id: 'v36', softwareId: '16', version: '1.25.3', downloadUrl: 'https://github.com/nginx/nginx/archive/refs/tags/release-1.25.3.tar.gz', releaseNotes: 'Security fixes and bug fixes', releaseDate: '2024-01-05T00:00:00Z', isLatest: true, platform: 'Source', fileSize: '12.4 MB', checksum: 'sha256:bcd345' },
    { id: 'v37', softwareId: '16', version: '1.25.2', downloadUrl: 'https://github.com/nginx/nginx/archive/refs/tags/release-1.25.2.tar.gz', releaseNotes: 'Bug fixes', releaseDate: '2023-11-07T00:00:00Z', isLatest: false, platform: 'Source', fileSize: '12.3 MB', checksum: 'sha256:efg678' },
  ],
};

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function mockFetchAllSoftware(
  filters: SearchFilters = {},
  page = 1,
  pageSize = 20
): Promise<PaginatedResponse<Software>> {
  await delay(300);

  let filtered = [...MOCK_SOFTWARE];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    filtered = filtered.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (filters.category) {
    filtered = filtered.filter(s => s.category === filters.category);
  }

  if (filters.tags && filters.tags.length > 0) {
    filtered = filtered.filter(s => filters.tags!.some(t => s.tags.includes(t)));
  }

  if (filters.license) {
    filtered = filtered.filter(s => s.license.toLowerCase().includes(filters.license!.toLowerCase()));
  }

  filtered.sort((a, b) => a.name.localeCompare(b.name));

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const data = filtered.slice(start, end);

  return { data, count: total, page, pageSize, totalPages };
}

export async function mockFetchSoftwareWithVersions(slug: string): Promise<SoftwareWithVersions | null> {
  await delay(300);

  const software = MOCK_SOFTWARE.find(s => s.slug === slug);
  if (!software) return null;

  const versions = MOCK_VERSIONS[software.id] || [];
  const latestVersion = versions.find(v => v.isLatest) || versions[0] || null;
  const previousVersions = versions.filter(v => !v.isLatest).slice(0, 2);

  return {
    ...software,
    versions,
    latestVersion,
    previousVersions,
  };
}

export async function mockFetchCategories(): Promise<{ category: Category; count: number }[]> {
  await delay(100);

  const counts = MOCK_SOFTWARE.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {} as Record<Category, number>);

  return Object.entries(counts).map(([category, count]) => ({
    category: category as Category,
    count,
  }));
}

export async function mockFetchAllTags(): Promise<string[]> {
  await delay(100);
  const allTags = MOCK_SOFTWARE.flatMap(s => s.tags);
  return [...new Set(allTags)].sort();
}

export async function mockSubmitContribution(contribution: {
  type: 'new_software' | 'update' | 'report_broken_link';
  softwareName: string;
  softwareUrl?: string;
  category?: Category;
  description: string;
  reporterEmail?: string;
  reporterGithub?: string;
}): Promise<{ success: boolean; error?: string }> {
  await delay(500);
  console.log('Mock contribution submitted:', contribution);
  return { success: true };
}

// Force inclusion in bundle
export const MOCK_DATA_REGISTRY = {
  mockFetchAllSoftware,
  mockFetchSoftwareWithVersions,
  mockFetchCategories,
  mockFetchAllTags,
  mockSubmitContribution,
  MOCK_SOFTWARE,
  MOCK_VERSIONS,
};