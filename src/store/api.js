import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { NODE_APP_URL } from "../constants";
import { responseHandler, errorHandler } from "../utils";

const baseQuery = fetchBaseQuery({
  baseUrl: NODE_APP_URL + "/api/",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");    
    if (token && token !== 'undefined' && token !== 'null') {
      // The token from the response already includes "Bearer" prefix, so we don't need to add it
      // Just use the token directly instead of prefixing with "Bearer "
      headers.set("Authorization", token);
    }
    return headers;
  },
});

// Enhanced baseQuery with token refresh capability
const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // If we get a 401 Unauthorized response, try to refresh the token
  if (result.error && result.error.status === 401) {
    // Try to get a new token
    const refreshToken = localStorage.getItem("refreshToken");
    
    if (refreshToken) {
      const refreshResult = await baseQuery(
        { url: 'auth/refresh', method: 'POST', body: { refreshToken } },
        api,
        extraOptions
      );

      // If we got a new token, retry the original query
      if (refreshResult.data) {
        if (refreshResult.data.token) {
          localStorage.setItem("token", refreshResult.data.token);
          
          // Retry the original query with new token
          result = await baseQuery(args, api, extraOptions);
        }
      } else {
        // If refresh fails, log the user out using our AuthErrorHandler
        import('../utils/authErrorHandler').then(({ handleAuthError }) => {
          handleAuthError(null, 'Session expired. Unable to refresh your token.');
        });
      }
    }
  }

  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ['User', 'Wallet', 'Profile'],
  endpoints: (build) => ({
    retrieve: build.query({
      query: ({ url, data }) => ({
        url: `read/${url}`,
        params: data,
      }),
      keepUnusedDataFor: 40,
      providesTags: (result, error, arg) => {
        // Add appropriate tags based on the endpoint
        if (arg.url.includes('profile')) {
          return ['Profile'];
        }
        if (arg.url.includes('wallet')) {
          return ['Wallet'];
        }
        return [];
      }
    }),

    create: build.mutation({
      query: ({ url, data }) => ({
        url: `create/${url}`,
        method: "POST",
        body: data,
      }),
      transformResponse: responseHandler,
      transformErrorResponse: errorHandler,
      // Invalidate relevant tags when creating data
      invalidatesTags: (result, error, arg) => {
        if (error) return [];
        
        const tags = [];
        if (arg.url.includes('profile')) tags.push('Profile');
        if (arg.url.includes('wallet')) tags.push('Wallet');
        
        return tags;
      }
    }),

    update: build.mutation({
      query: ({ url, data }) => ({
        url: `update/${url}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: responseHandler,
      transformErrorResponse: errorHandler,
      // Invalidate relevant tags when updating data
      invalidatesTags: (result, error, arg) => {
        if (error) return [];
        
        const tags = [];
        if (arg.url.includes('profile')) tags.push('Profile');
        if (arg.url.includes('wallet')) tags.push('Wallet');
        
        return tags;
      }
    }),

    status: build.mutation({
      query: ({ url, data }) => ({
        url: `status/${url}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: responseHandler,
      transformErrorResponse: errorHandler,
      // Invalidate relevant tags when updating status
      invalidatesTags: (result, error, arg) => {
        if (error) return [];
        return ['Profile', 'Wallet'];
      }
    }),

    delete: build.mutation({
      query: ({ url, data }) => ({
        url: `delete/${url}`,
        method: "DELETE",
        body: data,
      }),
      transformResponse: responseHandler,
      // Invalidate relevant tags when deleting data
      invalidatesTags: (result, error, arg) => {
        if (error) return [];
        return ['Profile', 'Wallet'];
      }
    }),
    
    // Auth check endpoint - useful for route protection
    authCheck: build.query({
      query: () => ({
        url: `auth/check`,
      }),
      keepUnusedDataFor: 0,
    }),
  }),
});

export const {
  useCreateMutation,
  useUpdateMutation,
  useDeleteMutation,
  useRetrieveQuery,
  useStatusMutation,
  useAuthCheckQuery
} = api;