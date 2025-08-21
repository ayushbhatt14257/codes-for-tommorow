import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// fetch posts

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
});

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    allPosts: [],
    currentPage: 1,
    postsPerPage: 6,
    loading: true,
    error: null,
  },
  reducers: {
    removePost: (state, action) => {
      const postId = action.payload;
      const index = state.allPosts.findIndex((post) => post.id === postId);
      if (index !== -1) {
        state.allPosts.splice(index, 1); // remove
      }
    },
    changePage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.allPosts = action.payload;
        state.loading = false;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      });
  },
});

export const { removePost, changePage } = postsSlice.actions;

export default postsSlice.reducer;
