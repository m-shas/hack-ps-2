import { describe, it, expect, vi, afterEach } from 'vitest';
import axios from 'axios';
import { getCustomers, runDecision, actOnGovernance } from './api';

vi.mock('axios');

describe('frontend API service', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch customers successfully from backend', async () => {
    const mockData = [{ id: '1', name: 'Test Client', arr: 100, health_score: 90, renewal_date: '2026-01-01', tier: 'Standard', industry: 'Logistics', metadata_json: {} }];
    vi.mocked(axios.get).mockResolvedValueOnce({ data: mockData });

    const result = await getCustomers();
    expect(result).toEqual(mockData);
    expect(axios.get).toHaveBeenCalledTimes(1);
  });

  it('should fallback to mock list when backend fails', async () => {
    vi.mocked(axios.get).mockRejectedValueOnce(new Error('Network Error'));

    const result = await getCustomers();
    expect(result.length).toBe(3); // returns the mock list of 3 customers
    expect(result[0].id).toBe('cust-acme-corp');
  });

  it('should request running a decision and handle fallback', async () => {
    vi.mocked(axios.post).mockRejectedValueOnce(new Error('Backend Unavailable'));

    const result = await runDecision('cust-acme-corp', 'Audit Event');
    expect(result.customer_id).toBe('cust-acme-corp');
    expect(result.status).toBe('PENDING_GOVERNANCE');
  });

  it('should request governance action and handle response', async () => {
    const mockResponse = { status: 'SUCCESS', recommendation_id: 'rec-1', new_status: 'APPROVED' };
    vi.mocked(axios.post).mockResolvedValueOnce({ data: mockResponse });

    const result = await actOnGovernance('rec-1', 'APPROVE');
    expect(result).toEqual(mockResponse);
  });
});
