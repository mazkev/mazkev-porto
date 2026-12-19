'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  X, Printer, Download, Mail, Phone, MapPin, Code, Briefcase,
  GraduationCap, LayoutGrid, Globe, Github, Linkedin, Layers, Server, Cpu,
  FileText, User, ExternalLink, Award
} from 'lucide-react';
import Image from 'next/image';
import { repoDescriptions } from './repoDescriptions';

interface ResumeViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export type ResumeRole = 'fullstack' | 'backend-go' | 'backend-java' | 'frontend';
export type CVLang = 'en' | 'id';

// Role configurations for Page 1, Page 2, and Page 3
const roleData = {
  // ==========================================
  // 1A. BACKEND ENGINEER (GO / GOLANG)
  // ==========================================
  'backend-go': {
    en: {
      roleTitle: 'Backend Engineer (Go / Golang)',
      roleSubtitle: 'Distributed Go Microservices • gRPC & Kafka • Clean Architecture • ACID PostgreSQL',
      executiveSummaryTitle: 'Executive Summary',
      executiveSummary: 'Backend Engineer (Go / Golang) with 2+ years of enterprise Application Support experience at PT PLN Icon+, maintaining >98% SLA compliance and authoring analytical SQL (PostgreSQL, Oracle, MySQL) for production reconciliation. Specializing in Go 1.25/1.26 microservices (Gin, Echo, gRPC/Protobuf) built with Clean Architecture (DDD), PostgreSQL ACID row-level locks, Redis caching, RabbitMQ, Kafka KRaft, OpenTelemetry, and Docker.',
      skillsLanguages: 'Go (Golang 1.25/1.26), SQL (PostgreSQL, Oracle, MySQL), Bash • Familiar: TypeScript, Java 17',
      skillsFrameworks: 'Go Clean Architecture (DDD), Gin, Echo, Fiber, gRPC (Protobuf v3), gRPC-Gateway, GORM, RESTful APIs • Familiar: Bun + Hono',
      skillsDatabases: 'PostgreSQL (ACID Transactions, Row-Level Locks, Connection Pooling), Redis (Cache-Aside, Rate Limiting), RabbitMQ, Apache Kafka KRaft, MongoDB, SQLite',
      skillsAi: 'AI-Assisted System Architecture (Claude, Gemini, OpenAI APIs), Prompt Engineering, Table-Driven Unit Testing & Incident RCA',
      skillsDevOps: 'Docker, Docker Compose, Kubernetes / Helm, OpenTelemetry, Jaeger, Prometheus, Grafana, Swagger / OpenAPI, GitHub Actions CI/CD',
      page2Title: 'Go Backend & Distributed Systems Directory',
      page2Subtitle: 'Clean Architecture APIs, gRPC Microservices & Transactional Engines',
      page3Title: 'Go Backend Visual Annex: 8 Microservices & API Architectures',
      page3Subtitle: 'Interactive API Contracts, Distributed Topologies & Schema Proofs',
    },
    id: {
      roleTitle: 'Backend Engineer (Go / Golang)',
      roleSubtitle: 'Microservices Go Terdistribusi • gRPC & Kafka • Clean Architecture • ACID PostgreSQL',
      executiveSummaryTitle: 'Ringkasan Eksekutif',
      executiveSummary: 'Backend Engineer (Go / Golang) dengan 2+ tahun pengalaman Application Support Enterprise di PT PLN Icon+, menjaga kepatuhan SLA >98% serta menulis query SQL analitis (PostgreSQL, Oracle, MySQL) untuk rekonsiliasi data produksi. Berfokus pada layanan mikro Go 1.25/1.26 (Gin, Echo, gRPC/Protobuf) berbasis Clean Architecture (DDD), transaksi atomik ACID PostgreSQL, Redis, RabbitMQ, Kafka KRaft, OpenTelemetry, dan Docker.',
      skillsLanguages: 'Go (Golang 1.25/1.26), SQL (PostgreSQL, Oracle, MySQL), Bash • Terbiasa: TypeScript, Java 17',
      skillsFrameworks: 'Go Clean Architecture (DDD), Gin, Echo, Fiber, gRPC (Protobuf v3), gRPC-Gateway, GORM, RESTful APIs • Terbiasa: Bun + Hono',
      skillsDatabases: 'PostgreSQL (Transaksi Atomik ACID, Row-Level Locks, Connection Pooling), Redis (Cache-Aside, Rate Limiting), RabbitMQ, Apache Kafka KRaft, MongoDB, SQLite',
      skillsAi: 'Arsitektur Sistem Berbasis AI (Claude, Gemini, OpenAI APIs), Prompt Engineering, Table-Driven Unit Testing & Analisis RCA Insiden',
      skillsDevOps: 'Docker, Docker Compose, Kubernetes / Helm, OpenTelemetry, Jaeger, Prometheus, Grafana, Swagger / OpenAPI, GitHub Actions CI/CD',
      page2Title: 'Direktori Proyek Backend Go & Sistem Terdistribusi',
      page2Subtitle: 'API Clean Architecture, Microservices gRPC & Mesin Transaksional',
      page3Title: 'Lampiran Visual Backend Go: 8 Arsitektur API & Microservices',
      page3Subtitle: 'Dokumentasi Kontrak API Interaktif, Topologi Terdistribusi & Pembuktian Skema',
    },
    metrics: [
      { num: '9 Repos', labelEn: 'Go Backend & Fullstack', labelId: 'Repo Go Backend & Fullstack' },
      { num: 'gRPC / Kafka', labelEn: 'Distributed Streaming', labelId: 'Streaming Terdistribusi' },
      { num: 'ACID Locks', labelEn: 'PostgreSQL Concurrency', labelId: 'Konkurensi PostgreSQL' },
      { num: '>98% SLA', labelEn: 'Enterprise App Support', labelId: 'Kepatuhan SLA Produksi' },
    ],
    visualCards: [
      {
        title: '1. Distributed Microservices Ecosystem (gRPC & Kafka)',
        cat: 'Go Backend',
        tech: 'Go 1.26 • gRPC/Protobuf • Kafka KRaft • RabbitMQ • OTel • K8s',
        descEn: 'Enterprise Go microservices combining gRPC-Gateway REST/Swagger, Redis cache, RabbitMQ, Kafka KRaft, OpenTelemetry, Jaeger, Prometheus & Grafana.',
        descId: 'Ekosistem microservices Go dengan gRPC-Gateway REST/Swagger, Redis, RabbitMQ, Kafka KRaft, OpenTelemetry, Jaeger, Prometheus & Grafana.',
        img: '/projects/goclean.png',
        link: 'https://github.com/mazkev/grpc',
        label: 'github.com/mazkev/grpc'
      },
      {
        title: '2. Go-Pro Clean Architecture & Kanban API',
        cat: 'Go Backend',
        tech: 'Go 1.26 • Gin • GORM • 4-Layer Clean Arch • Table-Driven Tests',
        descEn: '4-layer Clean Architecture REST API with relational Kanban engine, JWT/Bcrypt auth, goroutine workers, and ~15MB multi-stage Docker build.',
        descId: 'REST API 4-layer Clean Architecture dengan engine Kanban relasional, autentikasi JWT/Bcrypt, goroutines, dan Docker multi-stage ~15MB.',
        img: '/projects/trello.png',
        link: 'https://github.com/mazkev/go-pro',
        label: 'github.com/mazkev/go-pro'
      },
      {
        title: '3. GoFinance Digital Wallet & ACID Ledger',
        cat: 'Go Backend',
        tech: 'Go • Echo • PostgreSQL Row-Level Locks • Bcrypt PIN • Swagger',
        descEn: 'Digital wallet REST API simulation exploring ACID transactional account transfers, row-level locks (SELECT FOR UPDATE), and audit ledger logs.',
        descId: 'Simulasi REST API dompet digital untuk eksplorasi transfer saldo atomik ACID, row-level locks (SELECT FOR UPDATE), dan buku besar audit.',
        img: '/projects/gofinance.png',
        link: 'https://github.com/mazkev/go-banking-core-system',
        label: 'github.com/mazkev/go-banking-core-system'
      },
      {
        title: '4. Swagger Go API Gateway Engine',
        cat: 'Go Backend',
        tech: 'Go 1.26 • Gin • MongoDB v2 • Reverse Proxy • Swagger OpenAPI',
        descEn: 'Modular API gateway with interactive Swagger OpenAPI contract documentation, order lifecycle engine, and JWT authorization.',
        descId: 'API gateway modular dengan dokumentasi kontrak OpenAPI Swagger interaktif, lifecycle order, dan otorisasi JWT.',
        img: '/projects/swagger-go.png',
        link: 'https://github.com/mazkev/go-ecommerce-gateway-engine',
        label: 'github.com/mazkev/go-ecommerce-gateway-engine'
      },
      {
        title: '5. Go Clean Architecture Engine',
        cat: 'Go Backend',
        tech: 'Go • Gin • Clean Architecture (DDD) • PostgreSQL • Docker',
        descEn: 'Modular domain-driven design decoupling business logic, usecases, and repository data stores for maximum testability.',
        descId: 'Desain domain-driven modular yang memisahkan logika bisnis, usecase, dan repositori data untuk testability maksimal.',
        img: '/projects/goclean.png',
        link: 'https://github.com/mazkev/go-clean-arch',
        label: 'github.com/mazkev/go-clean-arch'
      },
      {
        title: '6. Digital Wallet Swagger UI & Transfer Suite',
        cat: 'Go Backend',
        tech: 'Go • Echo • Swagger UI • Bcrypt PIN • Audit Logs',
        descEn: 'Interactive API testing suite verifying balance inquiries, atomic debit/credit transactions, and audit ledger entries.',
        descId: 'Suite pengujian API interaktif untuk verifikasi cek saldo, transaksi debit/kredit atomik, dan mutasi buku besar.',
        img: '/projects/swagger-banking.png',
        link: 'https://github.com/mazkev/go-banking-core-system',
        label: 'github.com/mazkev/go-banking-core-system'
      },
      {
        title: '7. Go Enterprise REST API Boilerplate',
        cat: 'Go Backend',
        tech: 'Go • Gin • GORM • Redis Cache • Uber Zap • Graceful Shutdown',
        descEn: 'Go REST API boilerplate featuring Gin router, GORM ORM, Redis cache-aside, Uber Zap structured logging, and Swagger UI.',
        descId: 'Boilerplate Go REST API dengan Gin router, GORM ORM, caching Redis cache-aside, structured logging Uber Zap, dan Swagger UI.',
        img: '/projects/swagger-go.png',
        link: 'https://github.com/mazkev/go-rest-api-enterprise',
        label: 'github.com/mazkev/go-rest-api-enterprise'
      },
      {
        title: '8. SE Marketplace C2C (Go & React Fullstack)',
        cat: 'Go + React',
        tech: 'Go Clean Arch • Gin • GORM • PostgreSQL • React 19',
        descEn: 'Fullstack C2C escrow marketplace pairing a Go Clean Architecture REST API with PostgreSQL and React 19 live on Vercel.',
        descId: 'Platform e-commerce C2C memadukan REST API Go Clean Architecture dengan PostgreSQL, sistem escrow, dan React 19 di Vercel.',
        img: '/projects/semarketplace.jpg',
        link: 'https://semarketplace.vercel.app',
        label: 'semarketplace.vercel.app'
      }
    ]
  },

  // ==========================================
  // 1B. BACKEND ENGINEER (JAVA / SPRING BOOT)
  // ==========================================
  'backend-java': {
    en: {
      roleTitle: 'Backend Engineer (Java / Spring Boot)',
      roleSubtitle: 'Java 17/21 Virtual Threads • Spring Boot 3.3 • Spring Security JWT • Oracle & PostgreSQL',
      executiveSummaryTitle: 'Executive Summary',
      executiveSummary: 'Backend Engineer (Java / Spring Boot) with 2+ years of enterprise Application Support experience at PT PLN Icon+, maintaining >98% SLA compliance and authoring analytical SQL (Oracle, PostgreSQL, MySQL) for production reconciliation. Specializing in Java 17/21 Virtual Threads and Spring Boot 3.3 microservices with Spring Security 6 JWT/RBAC, Oracle 23ai, Redis 7, RabbitMQ, Bucket4j, OpenZipkin APM, and Docker.',
      skillsLanguages: 'Java (JDK 17 / 21 Virtual Threads), SQL (Oracle, PostgreSQL, MySQL), Bash • Familiar: Go, TypeScript',
      skillsFrameworks: 'Spring Boot 3.3, Spring Security 6 (JWT & RBAC), Spring Data JPA / Hibernate, Spring Data MongoDB, AOP Logging, OpenAPI 3.0',
      skillsDatabases: 'Oracle 23ai, PostgreSQL (ACID Transactions), Redis 7 (Distributed Cache), RabbitMQ (AMQP Broker), MongoDB, MySQL',
      skillsAi: 'AI-Assisted System Architecture (Claude, Gemini, OpenAI APIs), Prompt Engineering, Automated API Testing & Incident RCA',
      skillsDevOps: 'Docker, Docker Compose, OpenZipkin APM, Bucket4j Rate Limiting, Maven, Postman, Swagger UI, GitHub Actions CI/CD',
      page2Title: 'Java Spring Boot & Enterprise Backend Directory',
      page2Subtitle: 'High-Concurrency Java 21 Services, Security Gateways & Messaging Systems',
      page3Title: 'Java Backend Visual Annex: 6 Enterprise Systems & APIs',
      page3Subtitle: 'Spring Boot Microservices, Distributed Tracing & Database Architectures',
    },
    id: {
      roleTitle: 'Backend Engineer (Java / Spring Boot)',
      roleSubtitle: 'Java 17/21 Virtual Threads • Spring Boot 3.3 • Spring Security JWT • Oracle & PostgreSQL',
      executiveSummaryTitle: 'Ringkasan Eksekutif',
      executiveSummary: 'Backend Engineer (Java / Spring Boot) dengan 2+ tahun pengalaman Application Support Enterprise di PT PLN Icon+, menjaga kepatuhan SLA >98% serta menulis query SQL analitis (Oracle, PostgreSQL, MySQL) untuk rekonsiliasi data produksi. Berfokus pada Java 17/21 Virtual Threads dan Spring Boot 3.3 dengan Spring Security 6 JWT/RBAC, Oracle 23ai, Redis 7, RabbitMQ, Bucket4j, OpenZipkin APM, dan Docker.',
      skillsLanguages: 'Java (JDK 17 / 21 Virtual Threads), SQL (Oracle, PostgreSQL, MySQL), Bash • Terbiasa: Go, TypeScript',
      skillsFrameworks: 'Spring Boot 3.3, Spring Security 6 (JWT & RBAC), Spring Data JPA / Hibernate, Spring Data MongoDB, AOP Logging, OpenAPI 3.0',
      skillsDatabases: 'Oracle 23ai, PostgreSQL (Transaksi ACID), Redis 7 (Cache Terdistribusi), RabbitMQ (Message Broker), MongoDB, MySQL',
      skillsAi: 'Arsitektur Sistem Berbasis AI (Claude, Gemini, OpenAI APIs), Prompt Engineering, Otomasi Pengujian API & Analisis RCA Insiden',
      skillsDevOps: 'Docker, Docker Compose, OpenZipkin APM, Bucket4j Rate Limiting, Maven, Postman, Swagger UI, GitHub Actions CI/CD',
      page2Title: 'Direktori Proyek Java Spring Boot & Sistem Enterprise',
      page2Subtitle: 'Layanan Konkurensi Tinggi Java 21, Security Gateway & Sistem Messaging',
      page3Title: 'Lampiran Visual Backend Java: 6 Sistem Enterprise & API',
      page3Subtitle: 'Microservices Spring Boot, Distributed Tracing & Arsitektur Basis Data',
    },
    metrics: [
      { num: 'Java 21', labelEn: 'Virtual Threads & Boot 3.3', labelId: 'Virtual Threads & Boot 3.3' },
      { num: 'Oracle 23ai', labelEn: 'Enterprise SQL & JPA', labelId: 'SQL Enterprise & JPA' },
      { num: 'OpenZipkin', labelEn: 'APM & Correlation Tracing', labelId: 'APM & Correlation Tracing' },
      { num: '>98% SLA', labelEn: 'Enterprise App Support', labelId: 'Kepatuhan SLA Produksi' },
    ],
    visualCards: [
      {
        title: '1. Enterprise Marketplace Backend (Java 21)',
        cat: 'Java Backend',
        tech: 'Java 21 Virtual Threads • Spring Boot 3.3 • Oracle 23ai • Redis 7 • Zipkin',
        descEn: 'High-concurrency marketplace API featuring Java 21 Virtual Threads, Spring Security 6 JWT, Token Bucket rate limiting, RabbitMQ & OpenZipkin APM.',
        descId: 'REST API marketplace konkurensi tinggi dengan Java 21 Virtual Threads, Spring Security 6 JWT, Token Bucket, Oracle 23ai, RabbitMQ & OpenZipkin.',
        img: '/projects/swagger-go.png',
        link: 'https://github.com/mazkev/test-java',
        label: 'github.com/mazkev/test-java'
      },
      {
        title: '2. Spring Boot Enterprise Platform',
        cat: 'Java Backend',
        tech: 'Java 17 • Spring Boot 3.3 • JWT • AOP • Bucket4j • MongoDB',
        descEn: 'Enterprise platform with Spring Security JWT, AOP audit logging, async event-driven mailers, Bucket4j rate limiting, and Docker.',
        descId: 'Platform enterprise dengan Spring Security JWT, audit logging AOP, emailer asinkron event-driven, dan rate limiting Bucket4j.',
        img: '/projects/marketinvent.png',
        link: 'https://github.com/mazkev/spring-boot-enterprise-platform',
        label: 'github.com/mazkev/spring-boot-enterprise-platform'
      },
      {
        title: '3. Java Spring Commerce & Warehousing Platform',
        cat: 'Java Fullstack',
        tech: 'Java 17 • Spring Boot 3.3 • Vue 3 Pinia • OpenPDF • PostgreSQL',
        descEn: 'Enterprise commerce and warehousing platform with Java 17, Spring Boot 3.3, Vue 3 Pinia, OpenPDF invoicing, Apache POI Excel export & PostgreSQL.',
        descId: 'Platform e-commerce dan pergudangan enterprise dengan Java 17, Spring Boot 3.3, Vue 3 Pinia, faktur OpenPDF, ekspor Excel POI & PostgreSQL.',
        img: '/projects/nexus.png',
        link: 'https://github.com/mazkev/java-spring-commerce-platform',
        label: 'github.com/mazkev/java-spring-commerce-platform'
      },
      {
        title: '4. Spring Boot Book Catalog Service',
        cat: 'Java Backend',
        tech: 'Java 17 • Spring Boot 3.3 • Spring Data MongoDB • OpenAPI 3.0',
        descEn: 'Modular book catalog service with Spring Data MongoDB, multi-field pagination search, automated OpenAPI documentation, and Docker.',
        descId: 'Layanan katalog buku modular dengan Spring Data MongoDB, pencarian multi-field, dokumentasi otomatis OpenAPI, dan Docker.',
        img: '/projects/marketinvent.png',
        link: 'https://github.com/mazkev/spring-boot-book-manager-api',
        label: 'github.com/mazkev/spring-boot-book-manager-api'
      },
      {
        title: '5. AI API Manager & Rate-Limiter Gateway',
        cat: 'API Gateway',
        tech: 'Reverse Proxy • Redis Rate Limiting • Token Quotas • Analytics',
        descEn: 'Reverse proxy API gateway supporting API key validation, distributed rate limiting, token quota tracking, and latency analytics.',
        descId: 'API gateway reverse proxy dengan validasi API key, rate limiting terdistribusi, pelacakan kuota token, dan analitik latensi.',
        img: '/projects/mazcloud.png',
        link: 'https://github.com/mazkev/AI-api-manager',
        label: 'github.com/mazkev/AI-api-manager'
      },
      {
        title: '6. Midtrans Payment Gateway & Invoicing API',
        cat: 'Payment API',
        tech: 'Webhook Verification • PDFKit Invoicing • Redis • Nodemailer',
        descEn: 'Payment processing backend with Midtrans webhook signature verification, automated digital PDF invoice rendering, and email notifications.',
        descId: 'Backend pemrosesan pembayaran dengan verifikasi webhook Midtrans, pembuatan invoice PDF otomatis, dan notifikasi email.',
        img: '/projects/semarketplace.jpg',
        link: 'https://github.com/mazkev/express-prisma-payment-api',
        label: 'github.com/mazkev/express-prisma-payment-api'
      }
    ]
  },

  // ==========================================
  // 2. FRONTEND & MOBILE ROLE
  // ==========================================
  frontend: {
    en: {
      roleTitle: 'Frontend & Mobile Engineer',
      roleSubtitle: 'Next.js 16 • React 19 • React Native (Expo) • Angular 19 • 60 FPS Canvas',
      executiveSummaryTitle: 'Executive Summary',
      executiveSummary: 'Frontend & Mobile Engineer with 2+ years of enterprise Application Support experience at PT PLN Icon+, maintaining >98% SLA compliance and resolving production UI/workflow issues. Specializing in Next.js 16, React 19, TypeScript, Angular 19, Vue 3, 60 FPS Canvas (React-Konva), and cross-platform mobile (React Native Expo, Flutter) across 20+ web/mobile apps and 12 live Vercel deployments.',
      skillsLanguages: 'TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS v4 • Familiar: Dart, SQL',
      skillsFrameworks: 'Next.js 16 (App Router), React 19, Tailwind CSS v4, Vue 3 (Pinia), Angular 19 (Signals) • Mobile: React Native (Expo SDK 56), Flutter (Riverpod 3)',
      skillsDatabases: 'Zustand, TanStack Query/Table, React-Konva (60 FPS Canvas), Web Audio API, Recharts, Responsive UI & A11y',
      skillsAi: 'AI-Assisted UI Prototyping (Gemini, Claude, OpenAI APIs), Component Generation, Prompt Engineering, Automated UI Testing',
      skillsDevOps: 'Git & GitHub, Postman, Webpack 5, Vite, Chrome DevTools Profiling, Vercel Edge Deployments',
      page2Title: 'Frontend Web & Mobile Engineering Directory',
      page2Subtitle: 'Modern Web Clients, Mobile Apps & 12 Verified Cloud Deployments',
      page3Title: 'Frontend & Mobile Visual Annex: 12 Production Interfaces & Demos',
      page3Subtitle: 'Vector Canvas Workstations, Dynamic Media Clients & Mobile App Views',
    },
    id: {
      roleTitle: 'Frontend & Mobile Engineer',
      roleSubtitle: 'Next.js 16 • React 19 • React Native (Expo) • Angular 19 • Kanvas 60 FPS',
      executiveSummaryTitle: 'Ringkasan Eksekutif',
      executiveSummary: 'Frontend & Mobile Engineer dengan 2+ tahun pengalaman Application Support Enterprise di PT PLN Icon+, menjaga kepatuhan SLA >98% serta menangani stabilitas antarmuka dan alur kerja pengguna produksi. Berfokus pada Next.js 16, React 19, TypeScript, Angular 19, Vue 3, kanvas 60 FPS (React-Konva), serta mobile cross-platform (React Native Expo, Flutter) pada 20+ aplikasi dan 12 live deployment Vercel.',
      skillsLanguages: 'TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS v4 • Terbiasa: Dart, SQL',
      skillsFrameworks: 'Next.js 16 (App Router), React 19, Tailwind CSS v4, Vue 3 (Pinia), Angular 19 (Signals) • Mobile: React Native (Expo SDK 56), Flutter (Riverpod 3)',
      skillsDatabases: 'Zustand, TanStack Query/Table, React-Konva (Kanvas 60 FPS), Web Audio API, Recharts, Desain UI Responsif & Aksesibilitas',
      skillsAi: 'Prototipe UI Berbasis AI (Gemini, Claude, OpenAI APIs), Generasi Komponen, Prompt Engineering, Otomasi Pengujian UI',
      skillsDevOps: 'Git & GitHub, Postman, Webpack 5, Vite, Profiling Chrome DevTools, Deployment Vercel Edge',
      page2Title: 'Direktori Proyek Frontend Web & Mobile',
      page2Subtitle: 'Klien Web Modern, Aplikasi Mobile & 12 Aplikasi Cloud Terverifikasi',
      page3Title: 'Lampiran Visual Frontend & Mobile: 12 Antarmuka Unggulan & Live Demo',
      page3Subtitle: 'Workstation Kanvas Vektor, Klien Media Dinamis & Tampilan Aplikasi Mobile',
    },
    metrics: [
      { num: '20+ Repos', labelEn: 'Frontend Web Apps', labelId: 'Aplikasi Web Frontend' },
      { num: '7 Repos', labelEn: 'Mobile Cross-Platform', labelId: 'Mobile Cross-Platform' },
      { num: '12 Live Apps', labelEn: 'Active Vercel URLs', labelId: 'Aplikasi Aktif Vercel' },
      { num: '100%', labelEn: 'TypeScript / Typed', labelId: 'TypeScript / Typed' },
    ],
    visualCards: [
      {
        title: '1. Canvass Visual Graphic Studio',
        cat: 'Frontend',
        tech: 'React 19 • React-Konva • Zustand • Tailwind CSS v4',
        descEn: 'Browser vector graphic publishing workspace with dual-layer 60 FPS canvas, multi-element transform matrices, and high-resolution export.',
        descId: 'Workstation desain vektor grafis berbasis web dengan dual-layer kanvas 60 FPS, manipulasi transform matriks elemen, dan ekspor multi-format.',
        img: '/projects/canvass.png',
        link: 'https://canva-clone-fawn.vercel.app',
        label: 'canva-clone-fawn.vercel.app'
      },
      {
        title: '2. Spotify Web Player & Visualizer',
        cat: 'Frontend',
        tech: 'Next.js 16 • Web Audio API • Frequency Visualizer • Tailwind',
        descEn: 'High-fidelity audio streaming client with real-time Web Audio API frequency analysis canvas visualizer and synchronized lyrics.',
        descId: 'Klien streaming audio dengan visualisasi frekuensi real-time Web Audio API pada kanvas, ekstraksi warna cover album, dan sinkronisasi lirik.',
        img: '/projects/spotify.png',
        link: 'https://spotify-clonez.vercel.app',
        label: 'spotify-clonez.vercel.app'
      },
      {
        title: '3. MarketX Angular 19 Storefront',
        cat: 'Frontend',
        tech: 'Angular 19 • Angular Signals • RxJS • Responsive Dash',
        descEn: 'Enterprise storefront powered by Angular 19 reactive Signals and RxJS event streams with live order tracking and merchant back-office.',
        descId: 'Storefront enterprise menggunakan reaktivitas Angular Signals dan RxJS event streams dengan pelacak status pesanan live dan back-office.',
        img: '/projects/marketx.png',
        link: 'https://market-x-angular.vercel.app',
        label: 'market-x-angular.vercel.app'
      },
      {
        title: '4. Trello Glassmorphism Kanban Workspace',
        cat: 'Frontend',
        tech: 'React 19 • Zustand • @hello-pangea/dnd • Tailwind v4',
        descEn: 'Glassmorphism Kanban project board with multi-axis drag-and-drop task sorting and card detail modal editing.',
        descId: 'Board manajemen proyek Kanban glassmorphism dengan drag-and-drop task sorting multi-axis dan pengeditan detail kartu modal.',
        img: '/projects/trello.png',
        link: 'https://trello-azure-five.vercel.app',
        label: 'trello-azure-five.vercel.app'
      },
      {
        title: '5. HubSpot Enterprise CRM Platform',
        cat: 'Frontend',
        tech: 'React 19 • Recharts • Tailwind CSS v4 • REST API',
        descEn: 'B2B sales and customer relationship management workspace featuring interactive deal pipelines, contacts table, and analytics.',
        descId: 'Workspace CRM penjualan enterprise dengan pipeline transaksi interaktif, tabel manajemen kontak, dan grafik analitik.',
        img: '/projects/hubspot.png',
        link: 'https://hub-spot-clone-five.vercel.app',
        label: 'hub-spot-clone-five.vercel.app'
      },
      {
        title: '6. Traveloka Mobile App Clone',
        cat: 'Mobile',
        tech: 'React Native 0.85 • Expo SDK 56 • Gemini AI Assistant',
        descEn: 'Mobile travel booking superapp featuring flight & hotel search grids, Gemini AI itinerary assistant, and QR e-ticket generation.',
        descId: 'Aplikasi mobile pemesanan perjalanan dengan grid pencarian penerbangan & hotel, asisten rencana perjalanan Gemini AI, dan tiket QR.',
        img: '/projects/nexus.png',
        link: 'https://github.com/mazkev/treveloka-react-native-expo',
        label: 'github.com/mazkev/treveloka-react-native-expo'
      },
      {
        title: '7. Indofooty Live Match Center',
        cat: 'Frontend',
        tech: 'Next.js 16 • Tailwind CSS v4 • Real-Time Sports Portal',
        descEn: 'Sports media portal featuring real-time match fixtures, league tables, article reader, and responsive admin editorial console.',
        descId: 'Portal media olahraga dengan jadwal pertandingan real-time, klasemen liga, pembaca berita, dan konsol admin responsif.',
        img: '/projects/indofooty.jpg',
        link: 'https://indofooty.vercel.app',
        label: 'indofooty.vercel.app'
      },
      {
        title: '8. Tokopedia React Storefront',
        cat: 'Frontend',
        tech: 'React 19 • Vitest • Custom Hooks • Optimistic Cart',
        descEn: 'High-performance marketplace storefront featuring optimistic shopping cart synchronization, category filter chips, and Vitest suite.',
        descId: 'Storefront e-commerce dengan sinkronisasi keranjang belanja optimistik, filter kategori, dan pengujian unit Vitest.',
        img: '/projects/tokopedia.png',
        link: 'https://tokopedia-react.vercel.app',
        label: 'tokopedia-react.vercel.app'
      },
      {
        title: '9. Konva Whiteboard Infinite Canvas',
        cat: 'Frontend',
        tech: 'React 19 • React-Konva • 60 FPS Dual-Layer • SVG Export',
        descEn: 'Infinite whiteboard canvas with dual-layer 60 FPS rendering, smooth vector pen drawing, shape snapping, and multi-format export.',
        descId: 'Kanvas whiteboard tak terbatas dengan rendering dual-layer 60 FPS, pena gambar vektor halus, dan ekspor multi-format.',
        img: '/projects/miro.png',
        link: 'https://github.com/mazkev/react-konva-whiteboard-canvas',
        label: 'github.com/mazkev/react-konva-whiteboard-canvas'
      },
      {
        title: '10. Netflix Cinema Streaming Client',
        cat: 'Frontend',
        tech: 'React 18 • Redux Toolkit • Webpack 5 • TMDB REST API',
        descEn: 'Cinematic video browsing platform with custom Webpack 5 architecture, TMDB catalog integration, and Storybook design system.',
        descId: 'Platform penjelajahan film bioskop dengan arsitektur Webpack 5 kustom, katalog TMDB API, dan sistem desain Storybook.',
        img: '/projects/netflix.jpg',
        link: 'https://github.com/mazkev/react-netflix-streaming-platform',
        label: 'github.com/mazkev/react-netflix-streaming-platform'
      },
      {
        title: '11. Umrah Travel Agency Booking Portal',
        cat: 'Frontend',
        tech: 'React 19 • Cost Calculator • Itineraries • Tailwind',
        descEn: 'Pilgrimage travel portal with dynamic package cost estimator, interactive daily itineraries, and WhatsApp booking consultation.',
        descId: 'Portal travel haji dan umrah dengan kalkulator estimasi biaya paket, jadwal perjalanan hari demi hari, dan integrasi konsultasi WhatsApp.',
        img: '/projects/umrah.jpg',
        link: 'https://github.com/mazkev/react-umrah-travel-landing',
        label: 'github.com/mazkev/react-umrah-travel-landing'
      },
      {
        title: '12. Cloud PaaS Deployment Console Simulator',
        cat: 'Cloud Tool',
        tech: 'React 19 • Terminal Stream Logs • DNS • Secrets Vault',
        descEn: 'PaaS cloud deployment simulator featuring real-time build streaming terminal logs, custom DNS domain routing, and environment secrets vault.',
        descId: 'Simulator konsol cloud PaaS dengan streaming log build terminal real-time, konfigurasi domain DNS, dan brankas rahasia env variables.',
        img: '/projects/cloudconsole.jpg',
        link: 'https://github.com/mazkev/react-cloud-console-simulator',
        label: 'github.com/mazkev/react-cloud-console-simulator'
      }
    ]
  },

  // ==========================================
  // 3. FULLSTACK ROLE (DEFAULT)
  // ==========================================
  fullstack: {
    en: {
      roleTitle: 'Fullstack Software Engineer',
      roleSubtitle: 'Backend Systems • Fullstack Platforms • Cloud Architecture',
      executiveSummaryTitle: 'Executive Summary',
      executiveSummary: 'Fullstack Software Engineer with 2+ years of enterprise Application Support experience at PT PLN Icon+, maintaining >98% SLA compliance and authoring analytical SQL (PostgreSQL, Oracle, MySQL) in production environments. Combining operational reliability with full-cycle engineering in Go, TypeScript, Next.js 16, React 19, and PostgreSQL across 20+ repositories and 12 live Vercel applications.',
      skillsLanguages: 'Go (Golang), TypeScript, JavaScript (Node.js), SQL (PostgreSQL, Oracle, MySQL), HTML5/CSS3 • Familiar: Java 17, Python 3, PHP 8',
      skillsFrameworks: 'Next.js 16 (App Router), React 19, Go (Gin/Echo, Clean Architecture), Tailwind CSS v4, RESTful APIs, WebSocket • Familiar: Java Spring Boot 3.3, Vue 3, Bun/Hono',
      skillsDatabases: 'PostgreSQL (ACID Transactions, Connection Pooling, Row Locks, Prisma/GORM), MySQL, Redis (Cache-Aside), MongoDB, SQLite',
      skillsAi: 'AI-Assisted Software Engineering (Claude, Gemini, OpenAI APIs), Agentic Coding Workflows, Prompt Engineering, Automated Unit Test Generation',
      skillsDevOps: 'Docker, Docker Compose, Git & GitHub, Postman, Swagger / OpenAPI 3.0, Linux Bash, Vercel Edge Deployments',
      page2Title: 'Software Engineering Project Directory',
      page2Subtitle: 'Curated Open-Source Production Projects Grouped by Engineering Pillars',
      page3Title: 'Visual Project Annex: 8 Flagship Fullstack Systems',
      page3Subtitle: 'Fullstack Architecture Proof: Live Vercel Deployments, Monorepo Systems & Relational Persistence',
    },
    id: {
      roleTitle: 'Fullstack Software Engineer',
      roleSubtitle: 'Sistem Backend • Platform Fullstack • Arsitektur Cloud',
      executiveSummaryTitle: 'Ringkasan Eksekutif',
      executiveSummary: 'Fullstack Software Engineer dengan 2+ tahun pengalaman Application Support Enterprise di PT PLN Icon+, menjaga kepatuhan SLA >98% serta menulis query SQL analitis (PostgreSQL, Oracle, MySQL) di lingkungan produksi. Menggabungkan keandalan operasional dengan rekayasa full-cycle menggunakan Go, TypeScript, Next.js 16, React 19, dan PostgreSQL pada 20+ repositori serta 12 aplikasi aktif di Vercel.',
      skillsLanguages: 'Go (Golang), TypeScript, JavaScript (Node.js), SQL (PostgreSQL, Oracle, MySQL), HTML5/CSS3 • Terbiasa: Java 17, Python 3, PHP 8',
      skillsFrameworks: 'Next.js 16 (App Router), React 19, Go (Gin/Echo, Clean Architecture), Tailwind CSS v4, RESTful APIs, WebSocket • Terbiasa: Java Spring Boot 3.3, Vue 3, Bun/Hono',
      skillsDatabases: 'PostgreSQL (Transaksi Atomik ACID, Connection Pooling, Row Locks, Prisma/GORM), MySQL, Redis (Cache-Aside), MongoDB, SQLite',
      skillsAi: 'Rekayasa Berbasis AI (AI-Assisted Engineering: Claude, Gemini, OpenAI APIs), Alur Kerja Agentic Coding, Prompt Engineering, Otomasi Unit Test',
      skillsDevOps: 'Docker, Docker Compose, Git & GitHub, Postman, Swagger / OpenAPI 3.0, Linux Bash, Deployment Vercel',
      page2Title: 'Direktori Proyek Rekayasa Perangkat Lunak',
      page2Subtitle: 'Katalog Proyek Produksi Terverifikasi Berdasarkan Pilar Rekayasa',
      page3Title: 'Lampiran Visual Portofolio: 8 Sistem Fullstack Unggulan',
      page3Subtitle: 'Bukti Arsitektur Sistem Fullstack: Live Demo Vercel, Monorepo & Integrasi Basis Data',
    },
    metrics: [
      { num: '20+ Repos', labelEn: 'Curated Repositories', labelId: 'Repositori Unggulan' },
      { num: '12 Live Apps', labelEn: 'Active Vercel URLs', labelId: 'Aplikasi Aktif Vercel' },
      { num: '>98% SLA', labelEn: 'Enterprise Support', labelId: 'Kepatuhan SLA' },
      { num: 'Clean Arch', labelEn: 'Modular Architecture', labelId: 'Arsitektur Modular' },
    ],
    visualCards: [
      {
        title: '1. BayE Auction & E-Commerce Marketplace',
        cat: 'Fullstack',
        tech: 'Next.js 16 • React 19 • Prisma 7 • LibSQL Serverless Database',
        descEn: 'Fullstack auction and e-commerce marketplace featuring live bidding simulation, serverless LibSQL database, product spec comparison, and QR invoice generation.',
        descId: 'Marketplace lelang dan e-commerce fullstack dengan simulasi live bidding, database serverless LibSQL, komparasi spesifikasi produk, dan faktur digital QR.',
        img: '/projects/tokopedia.png',
        link: 'https://github.com/mazkev/baye-ecommerce-marketplace',
        label: 'github.com/mazkev/baye-ecommerce-marketplace'
      },
      {
        title: '2. Go & React C2C Escrow Marketplace',
        cat: 'Fullstack',
        tech: 'Go Clean Arch • React 19 • PostgreSQL • Escrow Transactions',
        descEn: 'Fullstack C2C commerce platform pairing a Go Clean Architecture REST API with React 19 frontend, PostgreSQL transactions, and escrow fund protection.',
        descId: 'Platform e-commerce C2C memadukan backend Go Clean Architecture dengan frontend React 19, transaksi atomik PostgreSQL, dan rekening bersama.',
        img: '/projects/semarketplace.jpg',
        link: 'https://semarketplace.vercel.app',
        label: 'semarketplace.vercel.app'
      },
      {
        title: '3. Java Spring Commerce & Warehousing Platform',
        cat: 'Fullstack',
        tech: 'Java 17 • Spring Boot 3.3 • Vue 3 Pinia • OpenPDF • PostgreSQL',
        descEn: 'Enterprise fullstack commerce and inventory platform with Spring Boot 3.3, Vue 3 Pinia client, OpenPDF billing invoices, and Apache POI Excel export.',
        descId: 'Platform e-commerce dan pergudangan inventaris enterprise dengan Spring Boot 3.3, klien Vue 3 Pinia, faktur OpenPDF, dan laporan Excel Apache POI.',
        img: '/projects/marketinvent.png',
        link: 'https://github.com/mazkev/java-spring-commerce-platform',
        label: 'github.com/mazkev/java-spring-commerce-platform'
      },
      {
        title: '4. Go Clean Architecture Multi-Vendor Marketplace',
        cat: 'Fullstack',
        tech: 'Go 1.25 • Gin • React 19 • MongoDB NoSQL • Docker Compose',
        descEn: 'Multi-vendor commerce architecture pairing a Go Gin Clean Architecture backend with MongoDB NoSQL and a modern React 19 merchant interface.',
        descId: 'Marketplace multi-vendor memadukan backend Go Gin Clean Architecture dengan MongoDB NoSQL dan antarmuka merchant modern React 19.',
        img: '/projects/goclean.png',
        link: 'https://github.com/mazkev/go-clean-marketplace-fullstack',
        label: 'github.com/mazkev/go-clean-marketplace-fullstack'
      },
      {
        title: '5. Laravel 12 HRMS & Payroll Management Platform',
        cat: 'Fullstack',
        tech: 'PHP 8.3 • Laravel 12 • MySQL • Selfie GPS • Automated Payroll',
        descEn: 'Enterprise human resources and payroll management platform featuring selfie camera GPS attendance verification, shift scheduling, and salary calculation.',
        descId: 'Sistem manajemen SDM & payroll enterprise dengan absensi kamera selfie GPS, manajemen shift kerja, dan kalkulasi otomatis slip gaji karyawan.',
        img: '/projects/marketx.png',
        link: 'https://github.com/mazkev/laravel-hrms-platform',
        label: 'github.com/mazkev/laravel-hrms-platform'
      },
      {
        title: '6. FastAPI & Angular Multi-Vendor Marketplace',
        cat: 'Fullstack',
        tech: 'Python 3 • FastAPI • Angular 19 • PostgreSQL • Recommendation',
        descEn: 'High-throughput multi-vendor platform coupling asynchronous FastAPI backend with an Angular 19 reactive Signals storefront and recommendation logic.',
        descId: 'Platform multi-vendor memadukan backend asinkron FastAPI Python dengan antarmuka Angular 19 Signals dan sistem rekomendasi produk.',
        img: '/projects/marketx.png',
        link: 'https://github.com/mazkev/fastapi-angular-marketplace',
        label: 'github.com/mazkev/fastapi-angular-marketplace'
      },
      {
        title: '7. Express React P2P Marketplace Monorepo',
        cat: 'Fullstack',
        tech: 'Node.js • Express v5 • React 19 • Sequelize ORM • MySQL',
        descEn: 'Fullstack P2P monorepo with Express v5 and React 19, Sequelize ORM, atomic MySQL database order fulfillment, and role-based access control (RBAC).',
        descId: 'Monorepo marketplace P2P fullstack dengan Express v5 dan React 19, Sequelize ORM, transaksi pesanan database atomik MySQL, dan kontrol akses RBAC.',
        img: '/projects/swagger-go.png',
        link: 'https://github.com/mazkev/express-react-marketplace-monorepo',
        label: 'github.com/mazkev/express-react-marketplace-monorepo'
      },
      {
        title: '8. Bun Hono E-Commerce Engine & Storefront',
        cat: 'Fullstack',
        tech: 'Bun • Hono v4 • Drizzle ORM • TypeScript • WebSocket',
        descEn: 'High-velocity fullstack commerce engine running on Bun runtime with Drizzle ORM, real-time customer WebSocket chat, and coupon discount validation.',
        descId: 'Engine e-commerce fullstack berbasis Bun runtime dengan Drizzle ORM, live chat WebSocket, kupon diskon dinamis, dan OpenAPI documentation.',
        img: '/projects/mazmarket.png',
        link: 'https://github.com/mazkev/hono-ecommerce-engine',
        label: 'github.com/mazkev/hono-ecommerce-engine'
      }
    ]
  }
};

const commonText = {
  en: {
    downloadBtn: 'Download PDF',
    printBtn: 'Print / PDF',
    experienceTitle: 'Professional Experience',
    skillsTitle: 'Technical Competencies & Core Stack',
    educationTitle: 'Education',
    job1Title: 'Application Support Engineer',
    job1Company: 'PT PLN Icon+',
    job1Date: '2023 - Present',
    job1Bullet1: 'Investigated and resolved complex production incidents for nationwide enterprise utility platforms, consistently maintaining over 98% SLA compliance.',
    job1Bullet2: 'Authored advanced analytical SQL queries across PostgreSQL, Oracle, and MySQL for transactional reconciliation, anomaly investigation, and staged data patch verification under strict change management.',
    job1Bullet3: 'Monitored enterprise microservices and third-party API synchronizations via log telemetry dashboards (ELK/APM) within operational on-call rotations.',
    job1Bullet4: 'Analyzed distributed trace IDs and application stack traces to deliver comprehensive Root Cause Analysis (RCA) reports and collaborate with core developers on hotfix verification.',
    job1Bullet5: 'Standardized operational runbooks and investigative SQL query repositories, significantly reducing Mean Time to Resolve (MTTR) for recurring technical incidents.',
    job2Company: 'Independent Software Engineering & Portfolio Projects',
    job2Date: '2023 - Present',
    degree: 'Bachelor of Computer Science / Information Technology (S.Kom)',
    university: 'Universitas AMIKOM • GPA: 3.42 / 4.00',
    eduDate: '2017 - 2023',
    eduNote: '',
  },
  id: {
    downloadBtn: 'Unduh PDF',
    printBtn: 'Cetak / PDF',
    experienceTitle: 'Pengalaman Profesional',
    skillsTitle: 'Kompetensi Teknis & Core Stack',
    educationTitle: 'Pendidikan',
    job1Title: 'Application Support Engineer',
    job1Company: 'PT PLN Icon+',
    job1Date: '2023 - Sekarang',
    job1Bullet1: 'Menginvestigasi dan menyelesaikan insiden teknis serta anomali operasional pada sistem enterprise berskala nasional dengan konsistensi pencapaian target SLA di atas 98%.',
    job1Bullet2: 'Merancang query SQL analitis kompleks (PostgreSQL, Oracle, MySQL) untuk rekonsiliasi data transaksional, audit anomali, serta menyusun skrip perbaikan data terverifikasi sesuai prosedur change management.',
    job1Bullet3: 'Memantau kesehatan layanan microservices enterprise dan integrasi API pihak ketiga (payment gateway/partner) melalui dashboard telemetri log & APM dalam rotasi operasional on-call.',
    job1Bullet4: 'Menganalisis error logs dan trace ID untuk menyusun laporan Root Cause Analysis (RCA), mereproduksi issue di staging, serta berkolaborasi dengan core developer dalam validasi patch dan hotfix rilis.',
    job1Bullet5: 'Menyusun dokumentasi runbook teknis dan standarisasi repositori query investigasi, berhasil memangkas durasi MTTR (Mean Time to Resolve) untuk kendala operasional berulang.',
    job2Company: 'Pengembangan Mandiri & Portofolio Proyek Rekayasa',
    job2Date: '2023 - Sekarang',
    degree: 'Sarjana Ilmu Komputer / Teknik Informatika (S.Kom)',
    university: 'Universitas AMIKOM • IPK: 3.42 / 4.00',
    eduDate: '2017 - 2023',
    eduNote: '',
  }
};

const RepoItem = ({ name, url, tech, lang }: { name: string; url: string; tech: string; lang: CVLang }) => {
  const desc = repoDescriptions[name] ? repoDescriptions[name][lang] : '';
  return (
    <div className="space-y-0.5 print:space-y-0">
      <div className="text-xs print:text-[8pt] font-sans leading-tight">
        <span className="font-mono font-bold text-slate-900">• <a href={url} target="_blank" rel="noreferrer" className="underline hover:text-sky-700">{name}</a></span>
        {desc && <span className="text-slate-600 text-[11px] print:text-[7.4pt] font-medium"> — {desc}</span>}
      </div>
      <div className="pl-3.5 print:pl-2 text-[10.5px] print:text-[6.8pt] font-mono text-slate-500 leading-tight">
        <span className="font-bold text-slate-700">{lang === 'en' ? 'Tech Stack:' : 'Teknologi:'}</span> {tech}
      </div>
    </div>
  );
};

export default function ResumeViewer({ isOpen, onClose }: ResumeViewerProps) {
  const [lang, setLang] = useState<CVLang>('id');
  const [activeRole, setActiveRole] = useState<ResumeRole>('fullstack');

  const handlePrint = () => window.print();

  if (!isOpen) return null;

  const currentRole = roleData[activeRole][lang];
  const t = commonText[lang];

  // Dynamic PDF download path matching role and language
  const pdfRoleSlug = activeRole.startsWith('backend') ? 'backend' : activeRole;
  const pdfDownloadPath = pdfRoleSlug === 'fullstack'
    ? (lang === 'id' ? '/resume-id.pdf' : '/resume.pdf')
    : (lang === 'id' ? `/resume-${pdfRoleSlug}-id.pdf` : `/resume-${pdfRoleSlug}.pdf`);

  const job2Title = lang === 'en'
    ? (activeRole === 'backend-go'
      ? 'Backend Engineer — Go / Golang (Independent Projects)'
      : activeRole === 'backend-java'
      ? 'Backend Engineer — Java / Spring Boot (Independent Projects)'
      : activeRole === 'frontend'
      ? 'Frontend & Mobile Engineer (Independent Projects)'
      : 'Software Engineer (Independent Projects)')
    : (activeRole === 'backend-go'
      ? 'Backend Engineer — Go / Golang (Proyek Rekayasa Mandiri)'
      : activeRole === 'backend-java'
      ? 'Backend Engineer — Java / Spring Boot (Proyek Rekayasa Mandiri)'
      : activeRole === 'frontend'
      ? 'Frontend & Mobile Engineer (Proyek Mandiri)'
      : 'Software Engineer (Proyek Rekayasa Mandiri)');

  const job2Bullets = lang === 'en' ? [
    'Independently architected, developed, and tested modular software systems, establishing clean code practices and automated test suites.',
    activeRole === 'backend-go'
      ? 'Independently architected and built 9+ Go backend services and fullstack platforms applying 4-layer Clean Architecture (DDD), gRPC/Protobuf, and Docker multi-stage builds.'
      : activeRole === 'backend-java'
      ? 'Independently architected and built Java 17/21 Spring Boot 3.3 backend services featuring Virtual Threads, Spring Security 6 JWT/RBAC, and Docker Compose orchestration.'
      : activeRole === 'frontend'
      ? 'Independently architected and built 20+ open-source frontend web and mobile applications with reactive state management and 60 FPS canvas graphics.'
      : 'Independently architected and built 20+ open-source software repositories applying Clean Architecture (DDD) and Docker containerization.',
    'Architected normalized relational database schemas with structured foreign keys, strict server-side schema validation, and decoupled domain layers (handler, service, repository) for long-term maintainability.',
    activeRole === 'backend-go'
      ? 'Developed a digital wallet simulation lab exploring concurrency safety and preventing double-spending via PostgreSQL row-level locks (SELECT FOR UPDATE) and Redis caching.'
      : activeRole === 'backend-java'
      ? 'Integrated Oracle 23ai, PostgreSQL, and MongoDB persistence paired with Redis 7 distributed caching, RabbitMQ async consumers, and OpenPDF/Apache POI reporting.'
      : activeRole === 'frontend'
      ? 'Engineered interactive user interfaces featuring dual-layer 60 FPS graphics (React-Konva), video editing timelines (Canvas/Web Audio), and cross-platform mobile apps (React Native Expo, Flutter).'
      : 'Engineered responsive fullstack architectures with PostgreSQL ACID transactions, Redis cache-aside caching, and real-time WebSocket communication.',
    activeRole === 'backend-go'
      ? 'Implemented OpenTelemetry/Jaeger distributed tracing, Prometheus/Grafana metrics, Kafka KRaft streaming, and automated table-driven unit tests.'
      : activeRole === 'backend-java'
      ? 'Implemented Token Bucket (Bucket4j) rate limiting, Correlation ID MDC logging, and OpenZipkin APM distributed tracing across microservice endpoints.'
      : activeRole === 'frontend'
      ? 'Deployed and maintained 26 interactive web applications live on Vercel with mobile-first responsiveness and accessible UI patterns.'
      : 'Deployed and maintained 26 interactive web applications live on Vercel with serverless database connectivity, Next.js 16 Server Components, and automated CI/CD pipelines.'
  ] : [
    'Merancang, membangun, dan menguji modul perangkat lunak secara mandiri dengan fokus pada arsitektur modular, clean code, serta automated test suite.',
    activeRole === 'backend-go'
      ? 'Secara mandiri merancang dan membangun 9+ layanan backend & fullstack Go berbasis 4-layer Clean Architecture (DDD), gRPC/Protobuf, dan Docker multi-stage build.'
      : activeRole === 'backend-java'
      ? 'Secara mandiri merancang dan membangun layanan backend Java 17/21 Spring Boot 3.3 dengan Virtual Threads, Spring Security 6 JWT/RBAC, dan orkestrasi Docker Compose.'
      : activeRole === 'frontend'
      ? 'Secara mandiri merancang dan membangun 20+ aplikasi frontend web dan mobile dengan state management reaktif dan kanvas grafis 60 FPS.'
      : 'Secara mandiri merancang dan membangun 20+ repositori perangkat lunak open-source berstandar Clean Architecture (DDD) dan kontainerisasi Docker.',
    'Merancang skema database relasional ternormalisasi, validasi skema input ketat di sisi API, dan pemisahan lapisan logika bisnis (handler, service, repository) untuk kemudahan pemeliharaan kode jangka panjang.',
    activeRole === 'backend-go'
      ? 'Membangun simulasi dompet digital sebagai proyek mandiri untuk mempelajari penanganan konkurensi dan pencegahan double-spending via row-level locks PostgreSQL (SELECT FOR UPDATE) dan caching Redis.'
      : activeRole === 'backend-java'
      ? 'Mengintegrasikan persistensi Oracle 23ai, PostgreSQL, dan MongoDB dengan distributed cache Redis 7, antrean asinkron RabbitMQ, serta pelaporan OpenPDF/Apache POI.'
      : activeRole === 'frontend'
      ? 'Membangun antarmuka interaktif berperforma tinggi dengan kanvas grafis 60 FPS (React-Konva), video editor in-browser (Canvas/Web Audio), dan mobile cross-platform (React Native Expo, Flutter).'
      : 'Merancang arsitektur aplikasi fullstack responsif dengan transaksi atomik ACID PostgreSQL, caching performa Redis cache-aside, dan komunikasi real-time WebSocket.',
    activeRole === 'backend-go'
      ? 'Menerapkan distributed tracing OpenTelemetry/Jaeger, metrik Prometheus/Grafana, streaming Kafka KRaft, serta table-driven unit tests.'
      : activeRole === 'backend-java'
      ? 'Menerapkan rate limiting Token Bucket (Bucket4j), Correlation ID MDC logging, serta distributed tracing OpenZipkin APM pada endpoint microservices.'
      : activeRole === 'frontend'
      ? 'Men-deploy dan mengelola 26 aplikasi web live demo di cloud Vercel dengan tampilan responsif mobile-first dan waktu muat cepat.'
      : 'Men-deploy dan mengelola 26 aplikasi web live demo di cloud Vercel dengan integrasi database serverless, Server Components Next.js 16, dan pipeline deployment otomatis.'
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end print:absolute print:inset-auto print:w-full print:h-auto print:block">
      <style jsx global>{`
        @page { size: A4; margin: 8mm 10mm; }
        @media print {
          .no-print { display: none !important; }
          html, body {
            height: auto !important;
            overflow: visible !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }
          body * { visibility: hidden; }
          #print-area, #print-area * { visibility: visible; }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100% !important;
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .print-page {
            box-sizing: border-box !important;
            width: 100% !important;
            min-height: 279mm !important;
            height: 279mm !important;
            max-height: 279mm !important;
            overflow: hidden !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            page-break-after: always !important;
            break-after: page !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .print-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
          .page-break {
            display: none !important;
          }
          #print-area * {
            color: black !important;
            border-color: #cbd5e1 !important;
          }
          #print-area a {
            color: #0284c7 !important;
          }
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm no-print"
      />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-5xl h-full print:h-auto bg-white text-slate-900 border-l border-slate-300 shadow-2xl flex flex-col z-10 font-sans"
      >
        {/* CONTROL HEADER (NO-PRINT) */}
        <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-300 dark:border-slate-800 flex items-center justify-between no-print flex-shrink-0 flex-wrap gap-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            {/* ROLE SELECTOR TABS */}
            <div className="flex items-center bg-slate-200 dark:bg-slate-800 p-1 rounded-xl border border-slate-300 dark:border-slate-700">
              <button
                onClick={() => setActiveRole('fullstack')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  activeRole === 'fullstack'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-black shadow'
                    : 'text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
                title="Tampilkan CV Khusus Fullstack (3 Halaman)"
              >
                <Layers size={13} /> Fullstack
              </button>
              <button
                onClick={() => setActiveRole('backend-go')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  activeRole === 'backend-go'
                    ? 'bg-cyan-600 text-white shadow'
                    : 'text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
                title="Tampilkan CV Khusus Backend Go (3 Halaman)"
              >
                <Server size={13} /> Backend (Go)
              </button>
              <button
                onClick={() => setActiveRole('backend-java')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  activeRole === 'backend-java'
                    ? 'bg-amber-600 text-white shadow'
                    : 'text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
                title="Tampilkan CV Khusus Backend Java Spring Boot (3 Halaman)"
              >
                <Server size={13} /> Backend (Java)
              </button>
              <button
                onClick={() => setActiveRole('frontend')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  activeRole === 'frontend'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
                title="Tampilkan CV Khusus Frontend & Mobile (3 Halaman)"
              >
                <Cpu size={13} /> Front End & Mobile
              </button>
            </div>

            {/* LANGUAGE TOGGLE */}
            <div className="flex items-center bg-slate-200 dark:bg-slate-800 p-1 rounded-xl border border-slate-300 dark:border-slate-700">
              <button
                onClick={() => setLang('id')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  lang === 'id'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-black shadow'
                    : 'text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
                title="Versi Bahasa Indonesia"
              >
                🇮🇩 ID
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-black shadow'
                    : 'text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white'
                }`}
                title="English Version"
              >
                🇬🇧 EN
              </button>
            </div>

            {/* ACTION BUTTONS */}
            <button
              onClick={handlePrint}
              title={lang === 'id' ? 'Cetak atau Simpan sebagai PDF terbaru (sesuai tab role aktif)' : 'Print or Save as latest A4 PDF (matches active role tab)'}
              className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-black text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <Printer size={14} /> {t.printBtn}
            </button>
            <a
              href={pdfDownloadPath}
              target="_blank"
              download={`resume-kevin-eka-pratama-${activeRole}${lang === 'id' ? '-id' : ''}.pdf`}
              title={lang === 'id' ? 'Unduh file PDF arsip statis — gunakan tombol Cetak / PDF untuk versi terbaru' : 'Download archived static PDF — use Print / PDF for the latest version'}
              className="px-3.5 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer border border-slate-400 dark:border-slate-700"
            >
              <Download size={14} /> {t.downloadBtn} ({activeRole.toUpperCase()})
            </a>
          </div>

          <button
            onClick={onClose}
            aria-label="Close resume"
            className="p-2 text-slate-500 hover:text-black dark:hover:text-white rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-all cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* PRINTABLE STRICT 3-PAGE BODY */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8 bg-white text-slate-900 print:p-0" id="print-area">
          <div className="max-w-4xl mx-auto font-sans">
            
            {/* ========================================================= */}
            {/* PAGE 1: EXECUTIVE PROFILE, EXPERIENCE & EDUCATION         */}
            {/* ========================================================= */}
            <div className="print-page flex flex-col justify-between">
              <div className="space-y-3.5 print:space-y-2">
                {/* HEADER */}
                <div className="border-b-2 border-slate-900 pb-3 print:pb-2 flex flex-row items-center justify-between gap-4 print:gap-2.5">
                  <div className="w-16 h-16 md:w-20 md:h-20 print:w-16 print:h-16 flex-shrink-0 rounded-xl overflow-hidden border-2 border-slate-900 shadow-sm bg-white print:border-none print:shadow-none">
                    <Image
                      src="/profile/kev.png"
                      alt="Kevin Eka Pratama"
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>

                  <div className="flex-grow space-y-0.5">
                    <h1 className="text-xl sm:text-2xl md:text-3xl print:text-xl font-black text-slate-900 uppercase tracking-tight">
                      Kevin Eka Pratama
                    </h1>
                    <p className="text-xs sm:text-sm print:text-[10.5px] font-extrabold text-slate-800 uppercase tracking-wide">
                      {currentRole.roleTitle}
                    </p>
                    <p className="text-[11px] print:text-[8.5px] font-bold text-slate-600">
                      {currentRole.roleSubtitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs print:text-[8.5px] text-slate-700 font-medium pt-0.5">
                      <span className="flex items-center gap-1 font-mono">
                        <Mail size={11} className="text-slate-900 print:w-2.5 print:h-2.5" /> kevinekapratama@gmail.com
                      </span>
                      <span className="hidden sm:inline print:inline">•</span>
                      <span className="flex items-center gap-1 font-mono">
                        <Phone size={11} className="text-slate-900 print:w-2.5 print:h-2.5" /> +62 (813) 2661-2344
                      </span>
                      <span className="hidden sm:inline print:inline">•</span>
                      <a href="https://mazkev.vercel.app" target="_blank" rel="noreferrer" className="flex items-center gap-1 font-mono text-slate-900 hover:underline">
                        <Globe size={11} className="text-slate-900 print:w-2.5 print:h-2.5" /> mazkev.vercel.app
                      </a>
                      <span className="hidden sm:inline print:inline">•</span>
                      <a href="https://github.com/mazkev" target="_blank" rel="noreferrer" className="flex items-center gap-1 font-mono text-slate-900 hover:underline">
                        <Github size={11} className="text-slate-900 print:w-2.5 print:h-2.5" /> github.com/mazkev
                      </a>
                      <span className="hidden sm:inline print:inline">•</span>
                      <a href="https://www.linkedin.com/in/kevin-ep" target="_blank" rel="noreferrer" className="flex items-center gap-1 font-mono text-slate-900 hover:underline">
                        <Linkedin size={11} className="text-slate-900 print:w-2.5 print:h-2.5" /> linkedin.com/in/kevin-ep
                      </a>
                      <span className="hidden sm:inline print:inline">•</span>
                      <span className="flex items-center gap-1 font-mono">
                        <MapPin size={11} className="text-slate-900 print:w-2.5 print:h-2.5" /> Jakarta, Indonesia
                      </span>
                    </div>
                  </div>
                </div>

                {/* EXECUTIVE SUMMARY */}
                <div className="space-y-1 print:space-y-0.5 print:break-inside-avoid">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-0.5">
                    <h2 className="text-xs sm:text-sm print:text-[10px] font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                      <User size={14} className="text-slate-900 print:w-3 print:h-3" /> {currentRole.executiveSummaryTitle}
                    </h2>
                    <span className="text-[10px] print:text-[7.5px] font-mono font-bold text-slate-500 uppercase">
                      {lang === 'en' ? `Target: ${activeRole.toUpperCase()} (Page 1 of ${activeRole === 'fullstack' ? '2' : '3'})` : `Target: ${activeRole.toUpperCase()} (Halaman 1 dari ${activeRole === 'fullstack' ? '2' : '3'})`}
                    </span>
                  </div>
                  <p className="text-slate-800 text-xs sm:text-sm print:text-[9.5px] leading-relaxed print:leading-normal font-medium text-justify">
                    {currentRole.executiveSummary}
                  </p>
                </div>

                {/* PROFESSIONAL EXPERIENCE */}
                <div className="space-y-1.5 print:space-y-1 print:break-inside-avoid">
                  <h2 className="text-xs sm:text-sm print:text-[10px] font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 flex items-center gap-1.5">
                    <Briefcase size={14} className="text-slate-900 print:w-3 print:h-3" /> {t.experienceTitle}
                  </h2>

                  <div className="space-y-2 print:space-y-1">
                    <div className="space-y-0.5 print:break-inside-avoid">
                      <div className="flex justify-between items-start flex-wrap gap-1">
                        <div>
                          <span className="font-extrabold text-slate-900 text-xs sm:text-sm print:text-[10px]">
                            {t.job1Title}
                          </span>
                          <span className="text-slate-500 text-xs print:text-[9px]"> • </span>
                          <span className="text-xs print:text-[9.5px] font-bold text-slate-700">
                            {t.job1Company}
                          </span>
                        </div>
                        <span className="text-[10px] print:text-[8px] font-mono font-bold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-300">
                          {t.job1Date}
                        </span>
                      </div>
                      <ul className="list-disc pl-4 text-slate-800 text-xs print:text-[9.2px] leading-relaxed print:leading-normal space-y-0.5 font-medium">
                        <li>{t.job1Bullet1}</li>
                        <li>{t.job1Bullet2}</li>
                        <li>{t.job1Bullet3}</li>
                        <li>{t.job1Bullet4}</li>
                        <li>{t.job1Bullet5}</li>
                      </ul>
                    </div>

                    <div className="space-y-0.5 print:break-inside-avoid">
                      <div className="flex justify-between items-start flex-wrap gap-1">
                        <div>
                          <span className="font-extrabold text-slate-900 text-xs sm:text-sm print:text-[10px]">
                            {job2Title}
                          </span>
                          <span className="text-slate-500 text-xs print:text-[9px]"> • </span>
                          <span className="text-xs print:text-[9.5px] font-bold text-slate-700">
                            {t.job2Company}
                          </span>
                        </div>
                        <span className="text-[10px] print:text-[8px] font-mono font-bold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-300">
                          {t.job2Date}
                        </span>
                      </div>
                      <ul className="list-disc pl-4 text-slate-800 text-xs print:text-[9.2px] leading-relaxed print:leading-normal space-y-0.5 font-medium">
                        {job2Bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* TECHNICAL COMPETENCIES */}
                <div className="space-y-1 print:space-y-0.5 print:break-inside-avoid">
                  <h2 className="text-xs sm:text-sm print:text-[10px] font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 flex items-center gap-1.5">
                    <Code size={14} className="text-slate-900 print:w-3 print:h-3" /> {t.skillsTitle} ({currentRole.roleTitle})
                  </h2>
                  
                  <div className="space-y-1 text-xs print:text-[9px] text-slate-800 leading-relaxed font-medium">
                    <p>
                      <strong>{activeRole.startsWith('backend') ? (lang === 'id' ? 'Bahasa Backend & Sistem:' : 'Backend Languages:') : activeRole === 'frontend' ? (lang === 'id' ? 'Bahasa Pemrograman Web:' : 'Frontend Languages:') : (lang === 'id' ? 'Bahasa Pemrograman:' : 'Programming Languages:')}</strong> {currentRole.skillsLanguages}
                    </p>
                    <p>
                      <strong>{activeRole.startsWith('backend') ? (lang === 'id' ? 'Framework & Microservices:' : 'Frameworks & Microservices:') : activeRole === 'frontend' ? (lang === 'id' ? 'Framework UI & Mobile:' : 'UI Frameworks & Mobile:') : (lang === 'id' ? 'Framework & Platform:' : 'Frameworks & Web Platforms:')}</strong> {currentRole.skillsFrameworks}
                    </p>
                    <p>
                      <strong>{activeRole.startsWith('backend') ? (lang === 'id' ? 'Database, Cache & Queue:' : 'Databases, Caching & Queues:') : activeRole === 'frontend' ? (lang === 'id' ? 'State & Grafis Interaktif:' : 'State & Interactive Graphics:') : (lang === 'id' ? 'Database & Penyimpanan Data:' : 'Databases & Data Integration:')}</strong> {currentRole.skillsDatabases}
                    </p>
                    <p>
                      <strong>{activeRole === 'frontend' ? (lang === 'id' ? 'AI & Rekayasa UI:' : 'AI & UI Engineering:') : activeRole.startsWith('backend') ? (lang === 'id' ? 'AI & Arsitektur Sistem:' : 'AI & Systems Engineering:') : (lang === 'id' ? 'Rekayasa Berbasis AI:' : 'AI-Assisted Engineering:')}</strong> {currentRole.skillsAi}
                    </p>
                    <p>
                      <strong>{activeRole === 'frontend' ? (lang === 'id' ? 'Tooling, Build & Deployment:' : 'Tooling, Build & Deployments:') : activeRole.startsWith('backend') ? (lang === 'id' ? 'DevOps & Infrastruktur:' : 'DevOps & Infrastructure:') : (lang === 'id' ? 'DevOps & Deployment Cloud:' : 'DevOps & Cloud Deployments:')}</strong> {currentRole.skillsDevOps}
                    </p>
                  </div>
                </div>

                {/* EDUCATION */}
                <div className="space-y-1 print:space-y-0.5 print:break-inside-avoid">
                  <h2 className="text-xs sm:text-sm print:text-[10px] font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 flex items-center gap-1.5">
                    <GraduationCap size={14} className="text-slate-900 print:w-3 print:h-3" /> {t.educationTitle}
                  </h2>
                  <div className="flex justify-between items-start flex-wrap gap-1 text-xs print:text-[9.5px]">
                    <div>
                      <span className="font-extrabold text-slate-900">
                        {t.degree}
                      </span>
                      <span className="text-slate-500"> • </span>
                      <span className="font-bold text-slate-700">
                        {t.university}
                      </span>
                    </div>
                    <span className="text-[10px] print:text-[8px] font-mono font-bold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-300">
                      {t.eduDate}
                    </span>
                  </div>
                </div>

                {/* VERIFIED CERTIFICATIONS (2x2 VISUAL ON SCREEN, COMPACT ATS LIST ON PRINT) */}
                {(() => {
                  const roleCerts = activeRole === 'backend-go'
                    ? [
                        { label: 'Software Engineer', issuer: 'HackerRank (Des 2026)', img: '/certificates/soft-eng.png', href: 'https://www.hackerrank.com/certificates/57e503236728' },
                        { label: 'Go (Intermediate)', issuer: 'HackerRank (Des 2026)', img: '/certificates/go-int.png', href: 'https://www.hackerrank.com/certificates/136f3b1976ff' },
                        { label: 'SQL (Advanced)', issuer: 'HackerRank (Des 2026)', img: '/certificates/sql-adv.png', href: 'https://www.hackerrank.com/certificates/d186def48e16' },
                        { label: 'REST API (Intermediate)', issuer: 'HackerRank (Des 2026)', img: '/certificates/rest-int.png', href: 'https://www.hackerrank.com/certificates/69826377f002' },
                      ]
                    : activeRole === 'backend-java'
                    ? [
                        { label: 'Software Engineer', issuer: 'HackerRank (Des 2026)', img: '/certificates/soft-eng.png', href: 'https://www.hackerrank.com/certificates/57e503236728' },
                        { label: 'Java (Basic)', issuer: 'HackerRank (Des 2026)', img: '/certificates/java-bsc.png', href: 'https://www.hackerrank.com/certificates/e84c1b60744a' },
                        { label: 'SQL (Advanced)', issuer: 'HackerRank (Des 2026)', img: '/certificates/sql-adv.png', href: 'https://www.hackerrank.com/certificates/d186def48e16' },
                        { label: 'REST API (Intermediate)', issuer: 'HackerRank (Des 2026)', img: '/certificates/rest-int.png', href: 'https://www.hackerrank.com/certificates/69826377f002' },
                      ]
                    : activeRole === 'frontend'
                    ? [
                        { label: 'Frontend Developer (React.js)', issuer: 'HackerRank (Des 2026)', img: '/certificates/frt-reac.png', href: 'https://www.hackerrank.com/certificates/dbc2c5428ca2' },
                        { label: 'Angular (Intermediate)', issuer: 'HackerRank (Des 2026)', img: '/certificates/ang-int.png', href: 'https://www.hackerrank.com/certificates/cd466d50d476' },
                        { label: 'Node.js (Intermediate)', issuer: 'HackerRank (Des 2026)', img: '/certificates/node-int.png', href: 'https://www.hackerrank.com/certificates/f7bfddce74d6' },
                        { label: 'REST API (Intermediate)', issuer: 'HackerRank (Des 2026)', img: '/certificates/rest-int.png', href: 'https://www.hackerrank.com/certificates/69826377f002' },
                      ]
                    : [
                        { label: 'Software Engineer', issuer: 'HackerRank (Des 2026)', img: '/certificates/soft-eng.png', href: 'https://www.hackerrank.com/certificates/57e503236728' },
                        { label: 'Go (Intermediate)', issuer: 'HackerRank (Des 2026)', img: '/certificates/go-int.png', href: 'https://www.hackerrank.com/certificates/136f3b1976ff' },
                        { label: 'Frontend Developer (React.js)', issuer: 'HackerRank (Des 2026)', img: '/certificates/frt-reac.png', href: 'https://www.hackerrank.com/certificates/dbc2c5428ca2' },
                        { label: 'SQL (Advanced)', issuer: 'HackerRank (Des 2026)', img: '/certificates/sql-adv.png', href: 'https://www.hackerrank.com/certificates/d186def48e16' },
                      ];

                  return (
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-0.5">
                        <h2 className="text-xs sm:text-sm print:text-[10px] font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                          <Award size={14} className="text-slate-900 print:w-3 print:h-3" />{' '}
                          {lang === 'en' ? 'Certifications & Verified Credentials' : 'Sertifikasi & Kredensial Terverifikasi'}
                        </h2>
                        <a
                          href="https://mazkev.vercel.app/certificates"
                          target="_blank"
                          rel="noreferrer"
                          className="text-[9.5px] print:text-[7.5px] font-mono font-bold text-sky-700 hover:underline uppercase"
                        >
                          {lang === 'en' ? 'All 36 Certs ↗' : 'Lihat 36 Sertifikat ↗'}
                        </a>
                      </div>

                      {/* Screen: Crisp 2x2 Visual Certificate Grid */}
                      <div className="grid grid-cols-2 gap-3 print:hidden">
                        {roleCerts.map((cert) => (
                          <a
                            key={cert.label}
                            href={cert.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group rounded-lg border border-slate-300 bg-white overflow-hidden hover:border-sky-600 transition-colors flex flex-col"
                          >
                            <div className="relative aspect-[4/3] w-full bg-slate-50 overflow-hidden">
                              <Image
                                src={cert.img}
                                alt={cert.label}
                                width={480}
                                height={360}
                                className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                              />
                            </div>
                            <span className="px-2 py-1 text-[11px] font-bold text-slate-800 text-center truncate border-t border-slate-200 bg-slate-50">
                              {cert.label}
                            </span>
                          </a>
                        ))}
                      </div>

                      {/* Print / A4 PDF: Compact ATS-Friendly 2-Column Text List (Zero Overflow) */}
                      <div className="hidden print:grid print:grid-cols-2 gap-x-4 gap-y-0.5 text-[7.8pt] text-slate-800 leading-tight font-medium">
                        {roleCerts.map((cert) => (
                          <a
                            key={`print-${cert.label}`}
                            href={cert.href}
                            target="_blank"
                            rel="noreferrer"
                            className="truncate hover:underline"
                          >
                            <span className="font-bold text-slate-900">• {cert.label}</span>{' '}
                            <span className="text-slate-600 font-mono text-[6.8pt]">— {cert.issuer}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {/* PILLAR 1 FOR FULLSTACK */}
                {activeRole === 'fullstack' && (
                  <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-0.5">
                      <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                        {lang === 'en' ? 'Pillar 1: Backend Systems & Distributed Services' : 'Pilar 1: Sistem Backend & Arsitektur Cloud'}
                      </h3>
                      <span className="text-[9px] print:text-[7.5px] font-mono font-bold text-slate-500 uppercase">
                        6 Repos
                      </span>
                    </div>
                    <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                      <RepoItem name="grpc" url="https://github.com/mazkev/grpc" tech="Go 1.26, gRPC/Protobuf, Kafka KRaft, RabbitMQ, Redis, OTel, Jaeger, K8s/Helm" lang={lang} />
                      <RepoItem name="test-java" url="https://github.com/mazkev/test-java" tech="Java 21 Virtual Threads, Spring Boot 3.3, Oracle 23ai, Redis, RabbitMQ, Zipkin" lang={lang} />
                      <RepoItem name="go-pro" url="https://github.com/mazkev/go-pro" tech="Go 1.26, Gin, GORM, 4-Layer Clean Arch, JWT, Table-Driven Tests, Docker" lang={lang} />
                      <RepoItem name="go-banking-core-system" url="https://github.com/mazkev/go-banking-core-system" tech="Go, Echo, PostgreSQL, ACID Row Locks, Bcrypt PIN, Swagger UI" lang={lang} />
                      <RepoItem name="go-ecommerce-gateway-engine" url="https://github.com/mazkev/go-ecommerce-gateway-engine" tech="Go 1.26, Gin, MongoDB, Reverse Proxy, Swagger OpenAPI" lang={lang} />
                      <RepoItem name="hono-ecommerce-engine" url="https://github.com/mazkev/hono-ecommerce-engine" tech="Bun Runtime, Hono v4, Drizzle ORM, WebSocket Live Chat, SQLite" lang={lang} />
                    </div>
                  </div>
                )}
              </div>

              {/* FOOTER PAGE 1 */}
              <div className="border-t border-slate-300 pt-1.5 flex justify-between items-center text-[10px] print:text-[8px] font-mono text-slate-500 mt-2">
                <span>Kevin Eka Pratama • {currentRole.roleTitle}</span>
                <span>kevinekapratama@gmail.com • +62 (813) 2661-2344</span>
                <span className="font-bold">
                  {lang === 'en' 
                    ? `Page 1 of ${activeRole === 'fullstack' ? '2' : '3'} (${activeRole === 'fullstack' ? 'Executive Profile & Pillar 1 Architecture' : 'Executive Profile'})` 
                    : `Halaman 1 dari ${activeRole === 'fullstack' ? '2' : '3'} (${activeRole === 'fullstack' ? 'Profil Eksekutif & Arsitektur Pilar 1' : 'Profil Eksekutif'})`}
                </span>
              </div>
            </div>

            {/* SCREEN DIVIDER */}
            <div className="no-print my-8 py-3 border-y-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-between text-xs font-mono text-slate-500">
              <span className="font-bold uppercase tracking-wider flex items-center gap-2 text-slate-900 dark:text-white">
                <LayoutGrid size={15} className="text-sky-600 dark:text-sky-400" />
                {activeRole === 'fullstack'
                  ? (lang === 'id' ? 'Halaman 2: Pilar 2 & 3 + Showcase 8 Platform Fullstack' : 'Page 2: Pillars 2 & 3 + 8 Flagship Fullstack Systems')
                  : (lang === 'id' ? `Halaman 2: Direktori Proyek Khusus (${activeRole.toUpperCase()})` : `Page 2: Dedicated Project Directory (${activeRole.toUpperCase()})`)}
              </span>
              <span className="bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded text-[10px] font-bold text-slate-700 dark:text-slate-300">
                Page 2 of {activeRole === 'fullstack' ? '2' : '3'}
              </span>
            </div>

            <div className="page-break" />

            {/* ========================================================= */}
            {/* PAGE 2: TECHNICAL PROJECT & REPOSITORY DIRECTORY          */}
            {/* ========================================================= */}
            {/* ========================================================= */}
            {/* PAGE 2: TECHNICAL PROJECT & REPOSITORY DIRECTORY          */}
            {/* ========================================================= */}
            <div className="print-page flex flex-col justify-between pt-2 print:pt-0">
              <div className="space-y-3.5 print:space-y-2">
                {/* PAGE 2 HEADER */}
                <div className="border-b-2 border-slate-900 pb-2 print:pb-1 flex justify-between items-baseline gap-2">
                  <div>
                    <h2 className="text-sm md:text-base print:text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                      <LayoutGrid size={16} className="text-slate-900 print:w-3 print:h-3" />
                      {activeRole === 'fullstack'
                        ? (lang === 'en' ? 'Fullstack Platforms, Frontend Workstations & Showcase' : 'Platform Fullstack, Aplikasi Web & Showcase Sistem')
                        : currentRole.page2Title}
                    </h2>
                    <p className="text-[11px] print:text-[8px] font-bold text-slate-600">
                      {activeRole === 'fullstack'
                        ? (lang === 'en' ? 'Pillars 2 & 3 Engineering Catalog + 8 Flagship Live Platforms' : 'Katalog Rekayasa Pilar 2 & 3 + 8 Platform Produksi Unggulan')
                        : currentRole.page2Subtitle}
                    </p>
                  </div>
                  <span className="text-[10px] print:text-[7.5px] font-mono font-bold text-slate-500 uppercase">
                    mazkev.vercel.app
                  </span>
                </div>

                {/* ROLE-SPECIFIC REPOSITORY DIRECTORY */}
                {activeRole === 'backend-go' && (
                  <div className="space-y-2.5 print:space-y-1.5">
                    {/* PILLAR 1: Distributed Go & Clean Architecture Engines */}
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-0.5">
                        <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                          {lang === 'en' ? 'Pillar 1: Go Microservices & Clean Architecture Systems' : 'Pilar 1: Microservices Go & Sistem Clean Architecture'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                        <RepoItem name="grpc" url="https://github.com/mazkev/grpc" tech="Go 1.26, gRPC/Protobuf, Kafka KRaft, RabbitMQ, Redis, OTel, Jaeger, K8s/Helm" lang={lang} />
                        <RepoItem name="go-pro" url="https://github.com/mazkev/go-pro" tech="Go 1.26, Gin, GORM, 4-Layer Clean Arch, JWT, Table-Driven Tests, Docker" lang={lang} />
                        <RepoItem name="go-banking-core-system" url="https://github.com/mazkev/go-banking-core-system" tech="Go, Echo, PostgreSQL, ACID Row-Level Locks, Bcrypt PIN, Swagger UI" lang={lang} />
                        <RepoItem name="go-distributed-microservices-lab" url="https://github.com/mazkev/go-distributed-microservices-lab" tech="Go, gRPC, Protobuf, RabbitMQ, Redis, Worker Pools, Docker" lang={lang} />
                        <RepoItem name="go-clean-arch" url="https://github.com/mazkev/go-clean-arch" tech="Go, Clean Architecture (DDD), Domain/Usecase/Repository, PostgreSQL" lang={lang} />
                        <RepoItem name="go-ecommerce-gateway-engine" url="https://github.com/mazkev/go-ecommerce-gateway-engine" tech="Go 1.26, Gin, MongoDB, Reverse Proxy, Swagger OpenAPI" lang={lang} />
                        <RepoItem name="go-rest-api-enterprise" url="https://github.com/mazkev/go-rest-api-enterprise" tech="Go, Gin, GORM, Redis Cache-Aside, Zap Structured Logging, Docker" lang={lang} />
                      </div>
                    </div>

                    {/* PILLAR 2: Go Fullstack Platforms */}
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-0.5">
                        <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                          {lang === 'en' ? 'Pillar 2: Go + React Fullstack Commerce Platforms' : 'Pilar 2: Platform Fullstack Go + React'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                        <RepoItem name="go-react-c2c-marketplace" url="https://github.com/mazkev/go-react-c2c-marketplace" tech="Go Clean Arch, Gin, GORM, PostgreSQL, React 19, Escrow Checkout" lang={lang} />
                        <RepoItem name="go-clean-marketplace-fullstack" url="https://github.com/mazkev/go-clean-marketplace-fullstack" tech="Go 1.25, Gin, Clean Architecture, MongoDB NoSQL, React 19, Docker Compose" lang={lang} />
                        <RepoItem name="tokopedia-react-storefront" url="https://github.com/mazkev/tokopedia-react-storefront" tech="Go REST API Backend, PostgreSQL, React 19, TypeScript" lang={lang} />
                      </div>
                    </div>

                    {/* PILLAR 3: Supporting Cloud APIs & Gateways */}
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-0.5">
                        <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                          {lang === 'en' ? 'Pillar 3: Supporting Cloud APIs, Gateways & Webhooks' : 'Pilar 3: API Cloud Pendukung, Gateway & Webhook'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                        <RepoItem name="AI-api-manager" url="https://github.com/mazkev/AI-api-manager" tech="Reverse Proxy Gateway, Redis Rate Limiting, API Key Auth, Token Quotas" lang={lang} />
                        <RepoItem name="hono-ecommerce-engine" url="https://github.com/mazkev/hono-ecommerce-engine" tech="Bun Runtime, Hono v4, Drizzle ORM, WebSocket Live Chat, OpenAPI" lang={lang} />
                        <RepoItem name="express-prisma-payment-api" url="https://github.com/mazkev/express-prisma-payment-api" tech="Midtrans Webhook Verification, PDFKit Invoicing, Redis, Nodemailer" lang={lang} />
                      </div>
                    </div>
                  </div>
                )}

                {activeRole === 'backend-java' && (
                  <div className="space-y-2.5 print:space-y-1.5">
                    {/* PILLAR 1: Java & Spring Boot Enterprise Systems */}
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-0.5">
                        <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                          {lang === 'en' ? 'Pillar 1: Java 17/21 & Spring Boot 3.3 Systems' : 'Pilar 1: Sistem Java 17/21 & Spring Boot 3.3'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                        <RepoItem name="test-java" url="https://github.com/mazkev/test-java" tech="Java 21 Virtual Threads, Spring Boot 3.3, Spring Security 6, Oracle 23ai, Redis 7, RabbitMQ, Zipkin" lang={lang} />
                        <RepoItem name="spring-boot-enterprise-platform" url="https://github.com/mazkev/spring-boot-enterprise-platform" tech="Java 17, Spring Boot 3.3, Spring Security JWT, AOP Logging, Bucket4j, MongoDB, Docker" lang={lang} />
                        <RepoItem name="java-spring-commerce-platform" url="https://github.com/mazkev/java-spring-commerce-platform" tech="Java 17, Spring Boot 3.3, Vue 3 Pinia, OpenPDF, Apache POI, PostgreSQL" lang={lang} />
                        <RepoItem name="spring-boot-book-manager-api" url="https://github.com/mazkev/spring-boot-book-manager-api" tech="Java 17, Spring Boot 3.3, Spring Data MongoDB, Multi-field Search, OpenAPI 3.0" lang={lang} />
                      </div>
                    </div>

                    {/* PILLAR 2: Supporting Enterprise APIs, Gateways & Messaging */}
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-0.5">
                        <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                          {lang === 'en' ? 'Pillar 2: API Gateways, Payment Webhooks & Caching Services' : 'Pilar 2: API Gateway, Payment Webhook & Layanan Cache'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                        <RepoItem name="AI-api-manager" url="https://github.com/mazkev/AI-api-manager" tech="Reverse Proxy Gateway, Redis Rate Limiting, API Key Auth, Latency Analytics" lang={lang} />
                        <RepoItem name="express-prisma-payment-api" url="https://github.com/mazkev/express-prisma-payment-api" tech="Midtrans Webhook Verification, PDFKit Invoicing, Redis, Nodemailer" lang={lang} />
                        <RepoItem name="express-realtime-api-service" url="https://github.com/mazkev/express-realtime-api-service" tech="Socket.IO Broadcasting, Dual DB (MongoDB + MySQL), Structured Logging" lang={lang} />
                        <RepoItem name="express-redis-url-shortener" url="https://github.com/mazkev/express-redis-url-shortener" tech="Redis Cache-Aside Pattern, Sub-millisecond Redirects, MongoDB" lang={lang} />
                      </div>
                    </div>

                    {/* PILLAR 3: Distributed Systems & Concurrency Reference */}
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-0.5">
                        <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                          {lang === 'en' ? 'Pillar 3: Distributed Systems & Concurrency Reference' : 'Pilar 3: Referensi Sistem Terdistribusi & Konkurensi'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                        <RepoItem name="grpc" url="https://github.com/mazkev/grpc" tech="gRPC/Protobuf, Kafka KRaft, RabbitMQ, Redis, OpenTelemetry, Jaeger, Prometheus" lang={lang} />
                        <RepoItem name="go-banking-core-system" url="https://github.com/mazkev/go-banking-core-system" tech="PostgreSQL ACID Transactions, Row-Level Locks (SELECT FOR UPDATE), Audit Ledger" lang={lang} />
                        <RepoItem name="hono-ecommerce-engine" url="https://github.com/mazkev/hono-ecommerce-engine" tech="Bun Runtime, Hono v4, Drizzle ORM, WebSocket Live Chat, OpenAPI" lang={lang} />
                      </div>
                    </div>
                  </div>
                )}

                {activeRole === 'frontend' && (
                  <div className="space-y-2.5 print:space-y-1.5">
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-0.5">
                        <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                          {lang === 'en' ? 'Flagship Frontend Web Applications & Interactive Workstations' : 'Aplikasi Web Unggulan & Workstation Grafis'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                        <RepoItem name="openeditpro" url="https://github.com/mazkev/openeditpro" tech="React 19, TypeScript, HTML5 Canvas, Web Audio API, MediaRecorder" lang={lang} />
                        <RepoItem name="react-canva-design-studio" url="https://github.com/mazkev/react-canva-design-studio" tech="React 19, TypeScript, React-Konva (60 FPS Infinite Canvas), Tailwind CSS" lang={lang} />
                        <RepoItem name="react-psiko-app" url="https://github.com/mazkev/react-psiko-app" tech="React, Vite, JavaScript, SVG Figural Tests, Auto Scoring & PDF/JSON Export" lang={lang} />
                        <RepoItem name="angular-marketplace-storefront" url="https://github.com/mazkev/angular-marketplace-storefront" tech="Angular 19, TypeScript, Reactive Signals, RxJS Event Streams, Tailwind CSS" lang={lang} />
                        <RepoItem name="nextjs-spotify-music-player" url="https://github.com/mazkev/nextjs-spotify-music-player" tech="Next.js 16, TypeScript, Web Audio API, Canvas Visualizer, Tailwind CSS" lang={lang} />
                        <RepoItem name="nextjs-nexus-workspace-studio" url="https://github.com/mazkev/nextjs-nexus-workspace-studio" tech="Next.js 16, React 19, dnd-kit Kanban, TanStack Table, Konva 2D" lang={lang} />
                      </div>
                    </div>

                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-0.5">
                        <h3 className="font-extrabold text-slate-900 text-xs print:text-[9.5px] uppercase tracking-wide">
                          {lang === 'en' ? 'Cross-Platform Mobile Applications' : 'Aplikasi Mobile Cross-Platform'}
                        </h3>
                      </div>
                      <div className="space-y-1.5 print:space-y-0.5 text-slate-700">
                        <RepoItem name="treveloka-react-native-expo" url="https://github.com/mazkev/treveloka-react-native-expo" tech="React Native 0.85, Expo Router, TypeScript, Gemini AI API Assistant" lang={lang} />
                        <RepoItem name="tiktok-clone-react-native-expo" url="https://github.com/mazkev/tiktok-clone-react-native-expo" tech="React Native, Expo Video Autoplay, Camera API, Interactive UI" lang={lang} />
                        <RepoItem name="flutter-grab-superapp-clone" url="https://github.com/mazkev/flutter-grab-superapp-clone" tech="Flutter 3, Dart, Riverpod 3, OpenStreetMap Live Driver Tracking" lang={lang} />
                      </div>
                    </div>

                    {/* 12 LIVE DEPLOYMENTS TABLE */}
                    <div className="space-y-1 print:space-y-0.5 print:break-inside-avoid">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-0.5">
                        <h3 className="text-xs print:text-[9.5px] font-extrabold uppercase tracking-wide text-slate-900">
                          {lang === 'en' ? '12 Verified Cloud Deployments (HTTP 200 OK on Vercel)' : '12 Aplikasi Aktif Terverifikasi di Cloud (Vercel)'}
                        </h3>
                        <span className="text-[9px] print:text-[7.5px] font-mono font-bold text-emerald-700 uppercase">
                          {lang === 'en' ? 'Clickable Live Demos' : 'Dapat Diuji Langsung'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[10px] print:text-[8px] font-mono">
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>1. SE Marketplace C2C:</strong>
                          <a href="https://semarketplace.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">semarketplace.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>2. Nexus Workspace Studio:</strong>
                          <a href="https://nexus-project-mu.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">nexus-project-mu.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>3. Spotify Music Player:</strong>
                          <a href="https://spotify-clonez.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">spotify-clonez.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>4. Indofooty Match Hub:</strong>
                          <a href="https://indofooty.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">indofooty.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>5. Canva Design Studio:</strong>
                          <a href="https://canva-clone-fawn.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">canva-clone-fawn.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>6. Trello Kanban Suite:</strong>
                          <a href="https://trello-azure-five.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">trello-azure-five.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>7. MarketX Angular Store:</strong>
                          <a href="https://market-x-angular.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">market-x-angular.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>8. HubSpot Enterprise CRM:</strong>
                          <a href="https://hub-spot-clone-five.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">hub-spot-clone-five.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>9. Tokopedia React Store:</strong>
                          <a href="https://tokopedia-react.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">tokopedia-react.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>10. Vue 3 Luxury E-Commerce:</strong>
                          <a href="https://aplikasi-vue.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">aplikasi-vue.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>11. Learn Go Code Sandbox:</strong>
                          <a href="https://learn-go-app-swart.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">learn-go-app-swart.vercel.app</a>
                        </div>
                        <div className="p-1 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>12. Developer Portfolio:</strong>
                          <a href="https://mazkev.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">mazkev.vercel.app</a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeRole === 'fullstack' && (
                  <div className="space-y-2 print:space-y-1">
                    {/* PILLARS 2 & 3 SIDE-BY-SIDE IN 2 COLUMNS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 print:gap-2">
                      {/* PILLAR 2 */}
                      <div className="bg-slate-50 border border-slate-300 print:border-slate-400 rounded-md p-2 print:p-1.5 space-y-1 print:space-y-0.5 print:break-inside-avoid flex flex-col justify-between shadow-sm print:shadow-none">
                        <div>
                          <div className="border-b border-slate-800 pb-0.5 flex justify-between items-center mb-1">
                            <h3 className="font-extrabold text-slate-900 text-xs print:text-[8.8px] uppercase tracking-wide">
                              {lang === 'en' ? 'Pillar 2: Fullstack & Mobile Platforms' : 'Pilar 2: Platform Fullstack & Mobile'}
                            </h3>
                            <span className="text-[9px] print:text-[7px] font-mono font-bold text-slate-700 uppercase bg-slate-200 px-1 py-0.2 rounded border border-slate-300">6 Repos</span>
                          </div>
                          <div className="space-y-1 print:space-y-0.5 text-slate-800">
                            <RepoItem name="baye-ecommerce-marketplace" url="https://github.com/mazkev/baye-ecommerce-marketplace" tech="Next.js 16, React 19, LibSQL Serverless, QR Invoices" lang={lang} />
                            <RepoItem name="tokopedia-react-storefront" url="https://github.com/mazkev/tokopedia-react-storefront" tech="React 19, TypeScript, Go REST API Backend, PostgreSQL" lang={lang} />
                            <RepoItem name="laravel-hrms-platform" url="https://github.com/mazkev/laravel-hrms-platform" tech="Laravel 12, PHP 8.3, MySQL, GPS Attendance, Payroll" lang={lang} />
                            <RepoItem name="java-spring-commerce-platform" url="https://github.com/mazkev/java-spring-commerce-platform" tech="Java 17, Spring Boot 3.3, Vue 3, Pinia, PostgreSQL" lang={lang} />
                            <RepoItem name="treveloka-react-native-expo" url="https://github.com/mazkev/treveloka-react-native-expo" tech="React Native 0.85, Expo Router, Gemini AI Assistant" lang={lang} />
                            <RepoItem name="flutter-grab-superapp-clone" url="https://github.com/mazkev/flutter-grab-superapp-clone" tech="Flutter 3, Dart, Riverpod 3, Driver Tracking" lang={lang} />
                          </div>
                        </div>
                      </div>

                      {/* PILLAR 3 */}
                      <div className="bg-slate-50 border border-slate-300 print:border-slate-400 rounded-md p-2 print:p-1.5 space-y-1 print:space-y-0.5 print:break-inside-avoid flex flex-col justify-between shadow-sm print:shadow-none">
                        <div>
                          <div className="border-b border-slate-800 pb-0.5 flex justify-between items-center mb-1">
                            <h3 className="font-extrabold text-slate-900 text-xs print:text-[8.8px] uppercase tracking-wide">
                              {lang === 'en' ? 'Pillar 3: Modern Frontend Workstations' : 'Pilar 3: Aplikasi Frontend Modern'}
                            </h3>
                            <span className="text-[9px] print:text-[7px] font-mono font-bold text-slate-700 uppercase bg-slate-200 px-1 py-0.2 rounded border border-slate-300">6 Repos</span>
                          </div>
                          <div className="space-y-1 print:space-y-0.5 text-slate-800">
                            <RepoItem name="openeditpro" url="https://github.com/mazkev/openeditpro" tech="React 19, TypeScript, HTML5 Canvas, Web Audio API, MediaRecorder" lang={lang} />
                            <RepoItem name="react-canva-design-studio" url="https://github.com/mazkev/react-canva-design-studio" tech="React 19, TypeScript, React-Konva 60 FPS, Canvas Export" lang={lang} />
                            <RepoItem name="react-psiko-app" url="https://github.com/mazkev/react-psiko-app" tech="React, Vite, SVG Figural Tests, Auto Scoring, PDF/JSON Export" lang={lang} />
                            <RepoItem name="angular-marketplace-storefront" url="https://github.com/mazkev/angular-marketplace-storefront" tech="Angular 19, TypeScript, Signals, RxJS Event Streams" lang={lang} />
                            <RepoItem name="nextjs-spotify-music-player" url="https://github.com/mazkev/nextjs-spotify-music-player" tech="Next.js 16, TypeScript, Web Audio API Canvas Visualizer" lang={lang} />
                            <RepoItem name="react-trello-kanban-suite" url="https://github.com/mazkev/react-trello-kanban-suite" tech="React 19, TypeScript, Zustand, Multi-axis Drag & Drop" lang={lang} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SHOWCASE 8 PLATFORM FULLSTACK UNGGULAN */}
                    <div className="space-y-2 print:space-y-1 print:break-inside-avoid">
                      <div className="border-b border-slate-800 pb-1 flex justify-between items-center">
                        <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm print:text-[9.8px] uppercase tracking-wide">
                          {lang === 'en' ? 'Flagship Fullstack Systems Showcase (8 Selected Architectures)' : 'Showcase 8 Platform Fullstack Unggulan'}
                        </h3>
                        <span className="text-[10px] print:text-[7.5px] font-mono font-bold text-slate-500 uppercase">
                          {lang === 'en' ? 'Live Deployments & Monorepos' : 'Aplikasi Live & Monorepo'}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 print:gap-2">
                        {roleData.fullstack.visualCards.map((p, idx) => (
                          <div
                            key={idx}
                            className="border border-slate-300 print:border-slate-400 rounded-lg p-2.5 print:p-1.5 bg-white flex flex-col justify-between print:break-inside-avoid shadow-sm print:shadow-none hover:border-slate-400 transition-colors h-full"
                          >
                            <div className="flex gap-2.5 items-start">
                              <div className="w-20 h-16 sm:w-24 sm:h-16 print:w-16 print:h-12 bg-slate-100 rounded-md overflow-hidden flex-shrink-0 border border-slate-300">
                                <Image
                                  src={p.img}
                                  alt={p.title}
                                  width={120}
                                  height={80}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0 space-y-0.5">
                                <div className="flex justify-between items-center gap-1">
                                  <span className="font-extrabold text-slate-900 text-xs sm:text-[13px] print:text-[8.8px] leading-tight truncate">
                                    {p.title}
                                  </span>
                                  <span className="text-[8px] print:text-[6.8px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 border border-slate-300 text-slate-900 uppercase flex-shrink-0">
                                    {p.cat}
                                  </span>
                                </div>
                                <div className="text-[9.5px] print:text-[7.2px] font-mono font-bold text-sky-800 truncate">
                                  {p.tech}
                                </div>
                                <p className="text-[10.5px] print:text-[7.4px] text-slate-800 font-medium leading-normal line-clamp-3">
                                  {lang === 'en' ? p.descEn : p.descId}
                                </p>
                              </div>
                            </div>
                            <div className="pt-1.5 mt-auto border-t border-slate-200 flex items-center justify-between text-[9px] print:text-[7px] font-mono">
                              <a
                                href={p.link}
                                target="_blank"
                                rel="noreferrer"
                                className="text-sky-700 hover:text-sky-900 hover:underline flex items-center gap-1 truncate font-bold"
                              >
                                <span>{p.label}</span>
                                <ExternalLink size={9} className="opacity-80 flex-shrink-0" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 12 LIVE DEPLOYMENTS TABLE */}
                    <div className="space-y-1.5 print:space-y-0.5 print:break-inside-avoid">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-0.5">
                        <h3 className="text-xs print:text-[9.2px] font-extrabold uppercase tracking-wide text-slate-900">
                          {lang === 'en' ? '12 Verified Cloud Deployments (HTTP 200 OK on Vercel)' : '12 Aplikasi Aktif Terverifikasi di Cloud (Vercel)'}
                        </h3>
                        <span className="text-[9.5px] print:text-[7.5px] font-mono font-bold text-emerald-700 uppercase">
                          {lang === 'en' ? 'Clickable Live Demos' : 'Dapat Diuji Langsung'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[10px] print:text-[7.5px] font-mono">
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>1. SE Marketplace C2C:</strong>
                          <a href="https://semarketplace.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">semarketplace.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>2. Nexus Workspace Studio:</strong>
                          <a href="https://nexus-project-mu.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">nexus-project-mu.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>3. Spotify Music Player:</strong>
                          <a href="https://spotify-clonez.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">spotify-clonez.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>4. Indofooty Match Hub:</strong>
                          <a href="https://indofooty.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">indofooty.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>5. Canva Visual Design Studio:</strong>
                          <a href="https://canva-clone-fawn.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">canva-clone-fawn.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>6. Trello Kanban Workspace:</strong>
                          <a href="https://trello-azure-five.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">trello-azure-five.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>7. MarketX Angular Store:</strong>
                          <a href="https://market-x-angular.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">market-x-angular.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>8. HubSpot Enterprise CRM:</strong>
                          <a href="https://hub-spot-clone-five.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">hub-spot-clone-five.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>9. Tokopedia React Store:</strong>
                          <a href="https://tokopedia-react.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">tokopedia-react.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>10. Vue 3 Luxury E-Commerce:</strong>
                          <a href="https://aplikasi-vue.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">aplikasi-vue.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>11. Learn Go Code Sandbox:</strong>
                          <a href="https://learn-go-app-swart.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">learn-go-app-swart.vercel.app</a>
                        </div>
                        <div className="p-1 px-1.5 rounded bg-slate-50 border border-slate-200 flex justify-between items-center">
                          <strong>12. Developer Portfolio:</strong>
                          <a href="https://mazkev.vercel.app" target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">mazkev.vercel.app</a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* AUDIT NOTE */}
                <div className="p-2 print:p-1.5 rounded bg-slate-100 border border-slate-300 text-[10px] print:text-[8px] text-slate-800 font-medium leading-tight">
                  <strong>{lang === 'en' ? 'Directory Audit Note: ' : 'Catatan Audit Direktori: '}</strong>
                  {lang === 'en' 
                    ? 'Full source code, commit history, and test suites for all repositories are publicly available at github.com/mazkev and interactive web workstation at mazkev.vercel.app.'
                    : 'Seluruh source code, riwayat komit, dan dokumentasi arsitektur untuk seluruh repositori terverifikasi dapat diaudit publik pada github.com/mazkev dan workstation mazkev.vercel.app.'}
                </div>
              </div>

              {/* FOOTER PAGE 2 */}
              <div className="border-t border-slate-300 pt-1.5 flex justify-between items-center text-[10px] print:text-[8px] font-mono text-slate-500 mt-2">
                <span>Kevin Eka Pratama • {currentRole.roleTitle}</span>
                <span>mazkev.vercel.app • github.com/mazkev</span>
                <span className="font-bold">
                  {activeRole === 'fullstack'
                    ? (lang === 'en' ? 'Page 2 of 2 (Pillars 2-3, Fullstack Showcase & Deployments)' : 'Halaman 2 dari 2 (Pilar 2-3, Showcase Fullstack & Deployment)')
                    : (lang === 'en' ? 'Page 2 of 3 (Dedicated Directory)' : 'Halaman 2 dari 3 (Direktori Terdedikasi)')}
                </span>
              </div>
            </div>

            {/* PAGE 3: VISUAL ANNEX FOR BACKEND & FRONTEND */}
            {activeRole !== 'fullstack' && (
              <>
                {/* SCREEN DIVIDER */}
                <div className="no-print my-8 py-3 border-y-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span className="font-bold uppercase tracking-wider flex items-center gap-2 text-slate-900 dark:text-white">
                    <FileText size={15} className="text-emerald-600 dark:text-emerald-400" />
                    {lang === 'id' ? `Halaman 3: Lampiran Visual Portofolio (${activeRole.toUpperCase()})` : `Page 3: Dedicated Visual Project Annex (${activeRole.toUpperCase()})`}
                  </span>
                  <span className="bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded text-[10px] font-bold text-slate-700 dark:text-slate-300">
                    Page 3 of 3
                  </span>
                </div>

                <div className="page-break" />

                {/* ========================================================= */}
                {/* PAGE 3: VISUAL PROJECT ANNEX (SHOWCASE GALLERY)           */}
                {/* ========================================================= */}
                <div className="print-page flex flex-col justify-between pt-2 print:pt-0">
                  <div className="space-y-3 print:space-y-2">
                    {/* PAGE 3 HEADER */}
                    <div className="border-b-2 border-slate-900 pb-2 print:pb-1.5 flex justify-between items-baseline gap-2">
                      <div>
                        <h2 className="text-sm md:text-base print:text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                          <FileText size={16} className="text-slate-900 print:w-3 print:h-3" />
                          {currentRole.page3Title}
                        </h2>
                        <p className="text-[11px] print:text-[8px] font-bold text-slate-600">
                          {currentRole.page3Subtitle}
                        </p>
                      </div>
                      <span className="text-[10px] print:text-[7.5px] font-mono font-bold text-slate-500 uppercase">
                        mazkev.vercel.app
                      </span>
                    </div>

                    {/* VISUAL CARDS GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 print:gap-1">
                      {roleData[activeRole].visualCards.map((p, idx) => (
                        <div
                          key={idx}
                          className="border border-slate-300 rounded-lg overflow-hidden bg-white flex flex-col justify-between print:break-inside-avoid shadow-sm print:shadow-none"
                        >
                          <div className="w-full bg-slate-100 border-b border-slate-200 relative overflow-hidden h-20 sm:h-24 print:h-[44px]">
                            <Image
                              src={p.img}
                              alt={p.title}
                              width={400}
                              height={180}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-1.5 print:p-1 space-y-0.5">
                            <div className="flex justify-between items-center gap-1">
                              <span className="font-extrabold text-slate-900 text-xs print:text-[8.5px] leading-tight truncate">
                                {p.title}
                              </span>
                              <span className="text-[8px] print:text-[6.8px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 uppercase flex-shrink-0">
                                {p.cat}
                              </span>
                            </div>
                            <div className="text-[8.5px] print:text-[6.8px] font-mono font-bold text-slate-600 truncate">
                              {p.tech}
                            </div>
                            <p className="text-[10px] print:text-[7.2px] text-slate-700 font-medium leading-tight">
                              {lang === 'en' ? p.descEn : p.descId}
                            </p>
                            <div className="pt-0.5 border-t border-slate-100 flex items-center gap-1 text-[9px] print:text-[6.8px] font-mono">
                              <a
                                href={p.link}
                                target="_blank"
                                rel="noreferrer"
                                className="text-sky-700 hover:underline flex items-center gap-0.5"
                              >
                                <span>{p.label}</span>
                                <ExternalLink size={9} className="opacity-70" />
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* AUDIT NOTICE */}
                    <div className="p-2 print:p-1.5 rounded bg-slate-100 border border-slate-300 text-[10px] print:text-[8px] text-slate-800 font-medium leading-tight">
                      <strong>{lang === 'en' ? 'Interactive Demonstration & Source Code Audit: ' : 'Demonstrasi Interaktif & Audit Kode Sumber: '}</strong>
                      {lang === 'en'
                        ? 'Live deployments, interactive case studies, architectural documentation, and full source code are accessible at mazkev.vercel.app and github.com/mazkev.'
                        : 'Seluruh demo aplikasi langsung, studi kasus interaktif, dokumentasi arsitektur, dan kode sumber dapat diakses publik pada mazkev.vercel.app dan github.com/mazkev.'}
                    </div>
                  </div>

                  {/* FOOTER PAGE 3 */}
                  <div className="border-t border-slate-300 pt-1.5 flex justify-between items-center text-[10px] print:text-[8px] font-mono text-slate-500 mt-2">
                    <span>Kevin Eka Pratama • {currentRole.roleTitle}</span>
                    <span>mazkev.vercel.app • github.com/mazkev</span>
                    <span className="font-bold">Page 3 of 3 (Visual Project Annex)</span>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      </motion.div>
    </div>
  );
}
