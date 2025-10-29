import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  QueryDocumentSnapshot,
  DocumentData,
} from 'firebase/firestore';
import { db } from './config';
import { BlogPost, Project, ContactMessage, SiteSettings } from '@/types';

// Blog Posts
export const getBlogPosts = async (publishedOnly = true) => {
  const postsRef = collection(db, 'blogPosts');
  let q = query(postsRef, orderBy('publishedAt', 'desc'));
  
  if (publishedOnly) {
    q = query(postsRef, where('published', '==', true), orderBy('publishedAt', 'desc'));
  }
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    publishedAt: doc.data().publishedAt?.toDate(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  })) as BlogPost[];
};

export const getBlogPost = async (slug: string) => {
  const postsRef = collection(db, 'blogPosts');
  const q = query(postsRef, where('slug', '==', slug));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) return null;
  
  const doc = snapshot.docs[0];
  return {
    id: doc.id,
    ...doc.data(),
    publishedAt: doc.data().publishedAt?.toDate(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  } as BlogPost;
};

export const createBlogPost = async (post: Omit<BlogPost, 'id'>) => {
  const postsRef = collection(db, 'blogPosts');
  return await addDoc(postsRef, post);
};

export const updateBlogPost = async (id: string, post: Partial<BlogPost>) => {
  const postRef = doc(db, 'blogPosts', id);
  return await updateDoc(postRef, {
    ...post,
    updatedAt: new Date(),
  });
};

export const deleteBlogPost = async (id: string) => {
  const postRef = doc(db, 'blogPosts', id);
  return await deleteDoc(postRef);
};

// Projects
export const getProjects = async (featuredOnly = false) => {
  const projectsRef = collection(db, 'projects');
  let q = query(projectsRef, orderBy('order', 'asc'));
  
  if (featuredOnly) {
    q = query(projectsRef, where('featured', '==', true), orderBy('order', 'asc'));
  }
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  })) as Project[];
};

export const getProject = async (id: string) => {
  const projectRef = doc(db, 'projects', id);
  const snapshot = await getDoc(projectRef);
  
  if (!snapshot.exists()) return null;
  
  return {
    id: snapshot.id,
    ...snapshot.data(),
    createdAt: snapshot.data()?.createdAt?.toDate(),
    updatedAt: snapshot.data()?.updatedAt?.toDate(),
  } as Project;
};

export const createProject = async (project: Omit<Project, 'id'>) => {
  const projectsRef = collection(db, 'projects');
  return await addDoc(projectsRef, project);
};

export const updateProject = async (id: string, project: Partial<Project>) => {
  const projectRef = doc(db, 'projects', id);
  return await updateDoc(projectRef, {
    ...project,
    updatedAt: new Date(),
  });
};

export const deleteProject = async (id: string) => {
  const projectRef = doc(db, 'projects', id);
  return await deleteDoc(projectRef);
};

// Contact Messages
export const getContactMessages = async () => {
  const messagesRef = collection(db, 'contactMessages');
  const q = query(messagesRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
  })) as ContactMessage[];
};

export const createContactMessage = async (message: Omit<ContactMessage, 'id'>) => {
  const messagesRef = collection(db, 'contactMessages');
  return await addDoc(messagesRef, message);
};

export const markMessageAsRead = async (id: string) => {
  const messageRef = doc(db, 'contactMessages', id);
  return await updateDoc(messageRef, { read: true });
};

// Site Settings
export const getSiteSettings = async () => {
  const settingsRef = doc(db, 'siteSettings', 'main');
  const snapshot = await getDoc(settingsRef);
  
  if (!snapshot.exists()) return null;
  
  return {
    id: snapshot.id,
    ...snapshot.data(),
    updatedAt: snapshot.data()?.updatedAt?.toDate(),
  } as SiteSettings;
};

export const updateSiteSettings = async (settings: Partial<SiteSettings>) => {
  const settingsRef = doc(db, 'siteSettings', 'main');
  return await updateDoc(settingsRef, {
    ...settings,
    updatedAt: new Date(),
  });
};
