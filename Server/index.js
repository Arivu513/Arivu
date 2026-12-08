import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

import { DEFAULT_UPCOMING_EVENTS, DEFAULT_PAST_EVENTS } from '../client/src/data/events.js';
import { DEFAULT_TEAM_MEMBERS } from '../client/src/data/team.js';
import { DEFAULT_CREDENTIALS } from '../client/src/data/credentials.js';
import {
  DEFAULT_NEWS_ITEMS,
  DEFAULT_VIDEOS,
  DEFAULT_MEDIA_CONTACT,
  DEFAULT_GALLERY_ITEMS,
} from '../client/src/data/newsGallery.js';
import { DEFAULT_BLOG_POSTS } from '../client/src/data/blogs.js';
import { DEFAULT_RESOURCES } from '../client/src/data/resources.js';
import { DEFAULT_TESTIMONIALS } from '../client/src/data/testimonials.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json({ limit: '15mb' }));

const opts = { timestamps: true, strict: false };

const UpcomingEvent = mongoose.model(
  'UpcomingEvent',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      image: String,
      audience: String,
      eventDate: String,
      date: String,
      time: String,
      mode: String,
      venue: String,
      meetingLink: String,
      seatsLeft: String,
      title: String,
      description: String,
      cardClass: String,
      _order: Number,
    },
    opts
  ),
  'upcoming_events'
);

const PastEvent = mongoose.model(
  'PastEvent',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      name: String,
      date: String,
      audience: String,
      outcome: String,
      photos: [{ src: String, alt: String, caption: String }],
      _order: Number,
    },
    opts
  ),
  'past_events'
);

const TeamMember = mongoose.model(
  'TeamMember',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      name: String,
      role: String,
      photo: String,
      qualifications: String,
      specialisations: String,
      languages: String,
      tags: [String],
      bio: String,
      _order: Number,
    },
    opts
  ),
  'team_members'
);

const Credential = mongoose.model(
  'Credential',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      name: String,
      logo: String,
      _order: Number,
    },
    opts
  ),
  'credentials'
);

const NewsItem = mongoose.model(
  'NewsItem',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      outlet: String,
      date: String,
      headline: String,
      thumbnail: String,
      link: String,
      _order: Number,
    },
    opts
  ),
  'news_items'
);

const VideoItem = mongoose.model(
  'VideoItem',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      title: String,
      description: String,
      url: String,
      _order: Number,
    },
    opts
  ),
  'videos'
);

const MediaContact = mongoose.model(
  'MediaContact',
  new mongoose.Schema(
    {
      photo: String,
      name: String,
      email: String,
    },
    opts
  ),
  'media_contact'
);

const GalleryItem = mongoose.model(
  'GalleryItem',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      album: String,
      title: String,
      caption: String,
      src: String,
      images: [String],
      _order: Number,
    },
    opts
  ),
  'gallery_items'
);

const BlogPost = mongoose.model(
  'BlogPost',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      image: String,
      category: String,
      readTime: String,
      heading: String,
      description: String,
      substackUrl: String,
      _order: Number,
    },
    opts
  ),
  'blog_posts'
);

const ResourceItem = mongoose.model(
  'ResourceItem',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      type: String,
      audience: String,
      title: String,
      whoFor: String,
      desc: String,
      url: String,
      to: String,
      quote: String,
      author: String,
      requiresEmail: Boolean,
      fileName: String,
      downloadContent: String,
      _order: Number,
    },
    opts
  ),
  'resources'
);

const Testimonial = mongoose.model(
  'Testimonial',
  new mongoose.Schema(
    {
      id: { type: String, required: true },
      category: String,
      tag: String,
      quote: String,
      author: String,
      role: String,
      _order: Number,
    },
    opts
  ),
  'testimonials'
);

const Submission = mongoose.model(
  'Submission',
  new mongoose.Schema(
    {
      type: { type: String, required: true, index: true },
      payload: { type: mongoose.Schema.Types.Mixed, required: true },
    },
    { timestamps: true }
  ),
  'submissions'
);

const KEY_MAP = {
  arivu_upcoming_events_v2: { model: UpcomingEvent, defaults: DEFAULT_UPCOMING_EVENTS, isSingle: false },
  arivu_past_events_v1: { model: PastEvent, defaults: DEFAULT_PAST_EVENTS, isSingle: false },
  arivu_team_members_v1: { model: TeamMember, defaults: DEFAULT_TEAM_MEMBERS, isSingle: false },
  arivu_credentials_logos_v1: { model: Credential, defaults: DEFAULT_CREDENTIALS, isSingle: false },
  arivu_news_mentions_v1: { model: NewsItem, defaults: DEFAULT_NEWS_ITEMS, isSingle: false },
  arivu_news_videos_v1: { model: VideoItem, defaults: DEFAULT_VIDEOS, isSingle: false },
  arivu_media_contact_v1: { model: MediaContact, defaults: DEFAULT_MEDIA_CONTACT, isSingle: true },
  arivu_gallery_photos_v1: { model: GalleryItem, defaults: DEFAULT_GALLERY_ITEMS, isSingle: false },
  arivu_blog_posts_v2: { model: BlogPost, defaults: DEFAULT_BLOG_POSTS, isSingle: false },
  arivu_resources_v1: { model: ResourceItem, defaults: DEFAULT_RESOURCES, isSingle: false },
  arivu_testimonials_v1: { model: Testimonial, defaults: DEFAULT_TESTIMONIALS, isSingle: false },
};

function stripMeta(doc) {
  const { _id, __v, createdAt, updatedAt, _order, ...rest } = doc;
  return rest;
}

async function seedIfEmpty() {
  for (const [key, entry] of Object.entries(KEY_MAP)) {
    const count = await entry.model.countDocuments();
    if (count === 0) {
      if (entry.isSingle) {
        await entry.model.create(entry.defaults);
      } else if (Array.isArray(entry.defaults) && entry.defaults.length > 0) {
        await entry.model.insertMany(
          entry.defaults.map((item, idx) => ({ ...item, _order: idx }))
        );
      }
      console.log(`Seeded MongoDB collection for ${key}`);
    }
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: mongoose.connection.readyState === 1,
    dbState: mongoose.connection.readyState,
    dbName: mongoose.connection.name || null,
  });
});

app.get('/api/content', async (_req, res) => {
  try {
    const result = {};
    for (const [key, entry] of Object.entries(KEY_MAP)) {
      if (entry.isSingle) {
        const doc = await entry.model.findOne({}).lean();
        result[key] = doc ? stripMeta(doc) : entry.defaults;
      } else {
        const docs = await entry.model.find({}).sort({ _order: 1, createdAt: 1 }).lean();
        result[key] = docs.map(stripMeta);
      }
    }
    res.json({ ok: true, data: result });
  } catch (err) {
    console.error('GET /api/content failed:', err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.put('/api/content/:key', async (req, res) => {
  try {
    const { key } = req.params;
    const { data } = req.body;
    const entry = KEY_MAP[key];
    if (!entry) {
      return res.status(400).json({ ok: false, error: `Unknown content key: ${key}` });
    }
    if (data === undefined) {
      return res.status(400).json({ ok: false, error: 'Missing data field' });
    }

    await entry.model.deleteMany({});
    if (entry.isSingle) {
      await entry.model.create(data);
    } else if (Array.isArray(data) && data.length > 0) {
      await entry.model.insertMany(
        data.map((item, idx) => ({ ...item, _order: idx }))
      );
    }
    res.json({ ok: true, key });
  } catch (err) {
    console.error('PUT /api/content/:key failed:', err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.delete('/api/content/:key', async (req, res) => {
  try {
    const { key } = req.params;
    const entry = KEY_MAP[key];
    if (!entry) {
      return res.status(400).json({ ok: false, error: `Unknown content key: ${key}` });
    }
    await entry.model.deleteMany({});
    if (entry.isSingle) {
      await entry.model.create(entry.defaults);
    } else if (Array.isArray(entry.defaults) && entry.defaults.length > 0) {
      await entry.model.insertMany(
        entry.defaults.map((item, idx) => ({ ...item, _order: idx }))
      );
    }
    res.json({ ok: true, key, reset: true });
  } catch (err) {
    console.error('DELETE /api/content/:key failed:', err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/submissions', async (req, res) => {
  try {
    const { type = 'general', payload } = req.body;
    if (!payload) {
      return res.status(400).json({ ok: false, error: 'Missing payload' });
    }
    const created = await Submission.create({ type, payload });
    res.status(201).json({ ok: true, id: created._id });
  } catch (err) {
    console.error('POST /api/submissions failed:', err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/submissions', async (_req, res) => {
  try {
    const items = await Submission.find({}).sort({ createdAt: -1 }).limit(100).lean();
    res.json({ ok: true, data: items });
  } catch (err) {
    console.error('GET /api/submissions failed:', err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

const distDir = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

async function start() {
  if (!MONGODB_URI) {
    console.error('MONGODB_URI is not set in .env');
    process.exit(1);
  }
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log('Connected to MongoDB Atlas:', mongoose.connection.name);
    await seedIfEmpty();
    app.listen(PORT, () => {
      console.log(`ARIVU API server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB Atlas connection error:', err.message);
    process.exit(1);
  }
}

start();
