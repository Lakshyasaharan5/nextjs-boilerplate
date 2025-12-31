"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="container py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Features & Integrations</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          This boilerplate comes with a powerful set of features and integrations to help you build modern web applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Supabase Authentication</CardTitle>
            <CardDescription>Secure user authentication</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Complete authentication flow with Supabase, including sign up, sign in, and password recovery. User data is securely stored and managed.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>NestJS Backend</CardTitle>
            <CardDescription>Powerful API framework</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Fully integrated NestJS backend with TypeORM for database operations, JWT authentication, and RESTful API endpoints.
            </p>
            <a 
              href="https://github.com/samuelp244/nestjs-boilerplate" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
              View on GitHub
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>JWT Authentication</CardTitle>
            <CardDescription>Secure token-based auth</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Seamless JWT token verification between Supabase and NestJS backend. Tokens are automatically passed in API requests.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>TypeORM Integration</CardTitle>
            <CardDescription>Elegant database management</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              TypeORM provides an elegant way to work with databases using TypeScript. Includes migrations, entities, and repositories.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tailwind CSS</CardTitle>
            <CardDescription>Modern styling framework</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Utility-first CSS framework for rapidly building custom user interfaces. Includes dark mode support and responsive design.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>React Query</CardTitle>
            <CardDescription>Data fetching library</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Powerful data fetching and caching for React applications. Handles loading states, error handling, and data synchronization.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
