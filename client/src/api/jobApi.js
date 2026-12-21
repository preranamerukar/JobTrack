import api from './axiosInstance';

// params example: { search: 'goo', status: 'Applied' }
export const getJobs = async (params = {}) => {
  const response = await api.get('/jobs', { params });
  return response.data; // { count, jobs: [...] }
};

export const getJob = async (id) => {
  const response = await api.get(`/jobs/${id}`);
  return response.data; // { job }
};

export const createJob = async (jobData) => {
  const response = await api.post('/jobs', jobData);
  return response.data; // { message, job }
};

export const updateJob = async (id, jobData) => {
  const response = await api.put(`/jobs/${id}`, jobData);
  return response.data; // { message, job }
};

export const deleteJob = async (id) => {
  const response = await api.delete(`/jobs/${id}`);
  return response.data; // { message, id }
};