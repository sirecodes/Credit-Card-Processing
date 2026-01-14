# SSDD Course Project - Subscription Management System

A secure subscription management application built with Next.js, Supabase, and Stripe for the Secure Software Design & Development (SSDD) university course.

## Overview

This project demonstrates secure implementation of user authentication, payment processing, and subscription management following SSDD principles and best practices.

## Tech Stack

- **Frontend**: Next.js with React
- **Authentication & Database**: Supabase (PostgreSQL)
- **Payment Processing**: Stripe (Checkout & Customer Portal)
- **Hosting**: Vercel

## Key Features

- Secure user authentication with Supabase Auth
- OAuth integration (GitHub)
- Protected API routes and middleware
- Stripe payment integration with webhook validation
- Automatic subscription sync via Stripe webhooks
- Customer portal for subscription management
- PostgreSQL database with proper schema design

## Architecture

The application follows a secure three-tier architecture:
- **Client Layer**: Next.js frontend with protected routes
- **API Layer**: Serverless functions with authentication middleware
- **Data Layer**: Supabase PostgreSQL with Row Level Security (RLS)

Stripe webhooks ensure real-time synchronization of subscription data between Stripe and the database.

## Setup Instructions

### Prerequisites

- Node.js 18+ and pnpm
- Supabase account
- Stripe account (test mode)
- Vercel account (for deployment)

### Environment Variables

Create `.env.local` with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_pk
STRIPE_SECRET_KEY=your_stripe_sk
STRIPE_WEBHOOK_SECRET=your_webhook_secret
NEXT_PUBLIC_SITE_URL=your_site_url
```

### Local Development

1. Install dependencies:
```bash
pnpm install
```

2. Set up local Supabase (requires Docker):
```bash
pnpm supabase:start
```

3. Run database migrations:
```bash
pnpm supabase:reset
```

4. Start Stripe webhook forwarding:
```bash
pnpm stripe:listen
```

5. Start development server:
```bash
pnpm dev
```

Visit `http://localhost:3000` to view the application.

## Security Features Implemented

- **Authentication**: Secure OAuth and email authentication
- **Authorization**: Row Level Security (RLS) policies in Supabase
- **API Security**: Webhook signature verification, environment variable validation
- **Data Protection**: Encrypted connections, secure session management
- **Input Validation**: Server-side validation for all user inputs
- **HTTPS**: Enforced in production

## Database Schema

The database includes the following main tables:
- `users`: User profiles synced with Supabase Auth
- `customers`: Stripe customer mapping
- `products`: Subscription products
- `prices`: Pricing information
- `subscriptions`: Active subscriptions with status tracking

## Deployment

Deploy to Vercel using the Supabase integration for automatic setup:

1. Push code to GitHub
2. Import project in Vercel
3. Add Supabase integration
4. Configure environment variables
5. Deploy

## SSDD Course Compliance

This project demonstrates:
- Secure coding practices
- Authentication and authorization
- Data encryption and protection
- Input validation and sanitization
- Secure API design
- Webhook security
- Environment variable management
- Database security with RLS

## Course Information

**Course**: Secure Software Design & Development (SSDD)  
**Institution**: Dawood University of Engineering & Technology 
**Semester**: 5th Semester

## License

MIT License - See LICENSE file for details

## Acknowledgments

Based on the [Next.js Subscription Payments Starter](https://github.com/vercel/nextjs-subscription-payments) template.