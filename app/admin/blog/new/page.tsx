'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Save, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { ProtectedRoute } from '@/components/admin/ProtectedRoute';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { createBlogPost } from '@/lib/firebase/firestore';
import { generateSlug, extractExcerpt } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

interface BlogPostForm {
  title: string;
  content: string;
  tags: string;
  published: boolean;
}

export default function NewBlogPost() {
  const [loading, setLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BlogPostForm>({
    defaultValues: {
      published: false,
    },
  });

  const watchedContent = watch('content');
  const watchedTitle = watch('title');

  const onSubmit = async (data: BlogPostForm) => {
    if (!user) {
      toast.error('You must be logged in to create a post');
      return;
    }

    setLoading(true);
    try {
      const slug = generateSlug(data.title);
      const excerpt = extractExcerpt(data.content);
      const tags = data.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      const postData = {
        title: data.title,
        slug,
        content: data.content,
        excerpt,
        tags,
        published: data.published,
        publishedAt: data.published ? new Date() : new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
        author: {
          uid: user.uid,
          name: user.displayName || user.email || 'Admin',
          email: user.email || '',
        },
      };

      await createBlogPost(postData);
      toast.success('Blog post created successfully!');
      router.push('/admin/blog');
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('Failed to create blog post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.back()}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-foreground">New Blog Post</h1>
                <p className="text-muted-foreground">
                  Create a new blog post for your portfolio
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                onClick={() => setPreviewMode(!previewMode)}
              >
                {previewMode ? (
                  <>
                    <EyeOff className="h-4 w-4 mr-2" />
                    Edit
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </>
                )}
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Post Content</CardTitle>
                    <CardDescription>
                      Write your blog post content here
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input
                      {...register('title', {
                        required: 'Title is required',
                        minLength: {
                          value: 5,
                          message: 'Title must be at least 5 characters',
                        },
                      })}
                      label="Post Title"
                      placeholder="Enter a compelling title..."
                      error={errors.title?.message}
                    />

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Content
                      </label>
                      {previewMode ? (
                        <div className="min-h-[400px] p-4 border rounded-md bg-muted/50">
                          <div className="prose max-w-none">
                            <h1 className="text-2xl font-bold mb-4">{watchedTitle || 'Untitled'}</h1>
                            <div className="whitespace-pre-wrap">
                              {watchedContent || 'Start writing your content...'}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <Textarea
                          {...register('content', {
                            required: 'Content is required',
                            minLength: {
                              value: 50,
                              message: 'Content must be at least 50 characters',
                            },
                          })}
                          placeholder="Write your blog post content here... (Markdown supported)"
                          className="min-h-[400px]"
                          error={errors.content?.message}
                        />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Publish Settings</CardTitle>
                    <CardDescription>
                      Configure how your post will be published
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <input
                        {...register('published')}
                        type="checkbox"
                        id="published"
                        className="rounded border-input"
                      />
                      <label htmlFor="published" className="text-sm font-medium">
                        Publish immediately
                      </label>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Uncheck to save as draft
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Tags</CardTitle>
                    <CardDescription>
                      Add tags to help categorize your post
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Input
                      {...register('tags')}
                      placeholder="react, nextjs, tutorial"
                      label="Tags (comma-separated)"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      Separate multiple tags with commas
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Post Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Slug:</span>
                      <span className="font-mono text-xs">
                        {watchedTitle ? generateSlug(watchedTitle) : 'auto-generated'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Excerpt:</span>
                      <span className="text-xs">
                        {watchedContent ? extractExcerpt(watchedContent).length : 0} chars
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
              >
                <Save className="h-4 w-4 mr-2" />
                {loading ? 'Saving...' : 'Save Post'}
              </Button>
            </div>
          </form>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
