import mongoose from "mongoose";
import Post from "../models/Post.js";
import SeoMeta from "../models/SeoMeta.js";
import { generateSlug, makeSlugUnique } from "../utils/slug.js";

function findBySlugOrId(Model, slugOrId) {
  const isId = mongoose.Types.ObjectId.isValid(slugOrId) && String(new mongoose.Types.ObjectId(slugOrId)) === slugOrId;
  if (isId) return Model.findById(slugOrId);
  return Model.findOne({ slug: slugOrId });
}

export const getPosts = async (req, res, next) => {
  try {
    const { category, limit = 20 } = req.query;
    const query = category ? { category } : {};
    const posts = await Post.find(query).sort({ createdAt: -1 }).limit(Number(limit));
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

export const getPostById = async (req, res, next) => {
  try {
    const slugOrId = req.params.id || req.params.slug;
    const post = await findBySlugOrId(Post, slugOrId);
    if (!post) return res.status(404).json({ message: "Post not found" });
    const postObj = post.toObject ? post.toObject() : post;
    const seoMeta = await SeoMeta.findOne({ entityType: "post", entityId: post._id }).lean();
    if (seoMeta) postObj.seoMeta = seoMeta;
    res.json(postObj);
  } catch (err) {
    next(err);
  }
};

// export const createPost = async (req, res) => {
//   try {
//     console.log('\n=== POST /posts Request ===');
//     console.log('Headers:', req.headers.authorization ? 'Bearer token present' : 'NO TOKEN');
//     console.log('Body:', req.body);
//     console.log('File:', req.file ? req.file.originalname : 'No file');
//     console.log('Authenticated Admin:', req.admin?.email || 'NOT AUTHENTICATED');
    
//     if (!req.admin) {
//       console.error('ERROR: Request not authenticated - no req.admin');
//       return res.status(401).json({ message: 'Not authenticated' });
//     }
    
//     const body = { ...req.body };
//     if (req.file?.path) body.image = req.file.path;
    
//     console.log('Creating post with:', body);
//     const post = await Post.create(body);
//     console.log('Post created successfully:', post._id);
//     res.status(201).json(post);
//   } catch (err) {
//     console.error('\n=== POST /posts ERROR ===');
//     console.error('Message:', err.message);
//     console.error('Name:', err.name);
//     console.error('Validation Errors:', err.errors);
//     if (err.message.includes('required')) {
//       console.error('Missing required field!');
//     }
//     res.status(500).json({ 
//       message: err.message, 
//       details: err.errors,
//       type: err.name 
//     });
//   }
// };


// export const createPost = async (req, res) => {
//   try {
//     console.log('\n=== POST /posts Request ===');
//     console.log('Headers:', req.headers.authorization ? 'Bearer token present' : 'NO TOKEN');
//     console.log('Body:', req.body);
//     console.log('File:', req.file ? req.file : 'No file');
//     console.log('Authenticated Admin:', req.admin?.email || 'NOT AUTHENTICATED');
    
//     if (!req.admin) {
//       return res.status(401).json({ message: 'Not authenticated' });
//     }

//     // Create post data
//     const postData = {
//       title: req.body.title,
//       category: req.body.category || 'General',
//       description: req.body.description,
//       author: req.body.author || 'Admin',
//     };

//     // If file uploaded, assign Cloudinary URL
//    // if (req.file?.path) postData.image = req.file.path;

// if (req.file?.path) postData.image = req.file.path; 
// else if (req.file?.url) postData.image = req.file.url; 
// else if (req.file?.secure_url) postData.image = req.file.secure_url;


//     console.log('Creating post with:', postData);

//     const post = await Post.create(postData);
//     res.status(201).json(post);
//   } catch (err) {
//     console.error('\n=== POST /posts ERROR ===');
//     console.error(err);
//     res.status(500).json({
//       message: err.message,
//       type: err.name,
//       details: err.errors || null,
//     });
//   }
// };


export const createPost = async (req, res) => {
  try {
    if (!req.admin) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const postData = {
      title: req.body.title,
      category: req.body.category || "General",
      description: req.body.description,
      author: req.body.author || "Admin",
      image: req.file?.path || req.file?.secure_url || null,
    };

    const post = await Post.create(postData);
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
};



// export const updatePost = async (req, res) => {
//   try {
//     const body = { ...req.body };
//     if (req.file?.path) body.image = req.file.path;
//     const post = await Post.findByIdAndUpdate(req.params.id, body, { new: true });
//     if (!post) return res.status(404).json({ message: "Post not found" });
//     res.json(post);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

export const updatePost = async (req, res, next) => {
  try {
    const updateData = {
      title: req.body.title,
      category: req.body.category,
      description: req.body.description,
      author: req.body.author,
    };

    // Only update image if a new file is uploaded
    if (req.file?.path || req.file?.secure_url) {
      updateData.image = req.file.path || req.file.secure_url;
    }

    const slugOrId = req.params.id || req.params.slug;
    const doc = await findBySlugOrId(Post, slugOrId);
    if (!doc) return res.status(404).json({ message: "Post not found" });
    if (updateData.title) {
      updateData.slug = await makeSlugUnique(Post, generateSlug(updateData.title), doc._id);
    }
    const post = await Post.findByIdAndUpdate(doc._id, updateData, { new: true });
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json(post);
  } catch (err) {
    next(err);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const slugOrId = req.params.id || req.params.slug;
    const doc = await findBySlugOrId(Post, slugOrId);
    if (!doc) return res.status(404).json({ message: "Post not found" });
    const post = await Post.findByIdAndDelete(doc._id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ message: "Post deleted" });
  } catch (err) {
    next(err);
  }
};
