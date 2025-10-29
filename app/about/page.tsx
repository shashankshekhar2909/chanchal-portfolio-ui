import React from 'react';
import { Code, Palette, Zap, Heart, Coffee, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function AboutPage() {
  const skills = [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express', 'Firebase', 'PostgreSQL', 'MongoDB'],
    },
    {
      category: 'Tools & Others',
      items: ['Git', 'Docker', 'Figma', 'Vercel', 'AWS'],
    },
  ];

  const interests = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'I believe in writing maintainable, readable, and efficient code that stands the test of time.',
    },
    {
      icon: Palette,
      title: 'Design Systems',
      description: 'Creating consistent and scalable design systems that enhance user experience.',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing applications for speed, accessibility, and user experience.',
    },
    {
      icon: BookOpen,
      title: 'Learning',
      description: 'Continuously learning new technologies and best practices in web development.',
    },
  ];

  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            About Me
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            I'm a passionate full-stack developer with a love for creating 
            beautiful, functional, and user-centered digital experiences.
          </p>
        </div>

        {/* Introduction */}
        <div className="mx-auto mt-16 max-w-2xl">
          <Card>
            <CardContent className="py-12">
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Hello! I'm Chanchal, a dedicated developer with over 3 years of experience 
                  in building modern web applications. My journey in tech started with a 
                  curiosity about how websites work, and it has evolved into a passion for 
                  creating solutions that make a real difference.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I specialize in React, Next.js, and Node.js, but I'm always eager to 
                  learn new technologies and frameworks. When I'm not coding, you can find 
                  me exploring new design trends, contributing to open-source projects, or 
                  sharing knowledge through blog posts and tutorials.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I believe in the power of technology to solve real-world problems and 
                  I'm committed to building applications that are not just functional, 
                  but also beautiful and accessible to everyone.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills */}
        <div className="mx-auto mt-16 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground text-center mb-8">
            Skills & Technologies
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((skill) => (
              <Card key={skill.category}>
                <CardHeader>
                  <CardTitle className="text-lg">{skill.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="mx-auto mt-16 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground text-center mb-8">
            What Drives Me
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {interests.map((interest) => (
              <Card key={interest.title} className="group hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <interest.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{interest.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {interest.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mx-auto mt-16 max-w-2xl text-center">
          <Card>
            <CardContent className="py-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Let's Work Together
              </h2>
              <p className="text-muted-foreground mb-6">
                I'm always interested in new opportunities and exciting projects. 
                Whether you have a project in mind or just want to chat about technology, 
                I'd love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Get In Touch
                </a>
                <a
                  href="/projects"
                  className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  View My Work
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
