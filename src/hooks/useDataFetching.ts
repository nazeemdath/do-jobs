import { useState, useEffect } from "react";

interface UseDataFetchingOptions<T> {
  fetchFn: () => Promise<T> | T;
  initialData?: T;
  delay?: number; // Simulate network delay in ms
}

interface UseDataFetchingReturn<T> {
  data: T | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Custom hook for data fetching with loading and error states
 * Ready for backend integration - just replace fetchFn with actual API calls
 * 
 * Usage:
 * const { data, isLoading, isError, error, refetch } = useDataFetching({
 *   fetchFn: async () => {
 *     const response = await fetch('/api/data');
 *     return response.json();
 *   },
 *   delay: 500 // Optional: simulate network delay
 * });
 */
export function useDataFetching<T>({
  fetchFn,
  initialData,
  delay = 0,
}: UseDataFetchingOptions<T>): UseDataFetchingReturn<T> {
  const [data, setData] = useState<T | undefined>(initialData);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setIsLoading(true);
      setIsError(false);
      setError(null);

      try {
        // Simulate network delay if specified
        if (delay > 0) {
          await new Promise(resolve => setTimeout(resolve, delay));
        }

        const result = await Promise.resolve(fetchFn());
        
        if (isMounted) {
          setData(result);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setIsError(true);
          setError(err instanceof Error ? err : new Error('An error occurred'));
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [refetchTrigger, delay]);

  const refetch = () => {
    setRefetchTrigger(prev => prev + 1);
  };

  return { data, isLoading, isError, error, refetch };
}
