import { ReactNode } from "react";
import { LoadingSpinner } from "./LoadingSpinner";
import { EmptyState } from "./EmptyState";
import { AlertTriangle, LucideIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface DataLoadingStateProps<T> {
  isLoading: boolean;
  isError?: boolean;
  error?: Error | null;
  data: T | undefined | null;
  isEmpty?: boolean;
  loadingComponent?: ReactNode;
  errorComponent?: ReactNode;
  emptyComponent?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: LucideIcon;
  onRetry?: () => void;
  children: (data: T) => ReactNode;
}

/**
 * DataLoadingState Component
 * Handles loading, error, empty, and success states for data fetching
 * 
 * Usage:
 * <DataLoadingState
 *   isLoading={isLoading}
 *   isError={isError}
 *   error={error}
 *   data={data}
 *   isEmpty={data?.length === 0}
 *   emptyTitle="No items found"
 *   onRetry={refetch}
 * >
 *   {(data) => <YourComponent data={data} />}
 * </DataLoadingState>
 */
export function DataLoadingState<T>({
  isLoading,
  isError = false,
  error = null,
  data,
  isEmpty = false,
  loadingComponent,
  errorComponent,
  emptyComponent,
  emptyTitle = "No data found",
  emptyDescription = "There's no data to display at the moment",
  emptyIcon = AlertTriangle,
  onRetry,
  children,
}: DataLoadingStateProps<T>) {
  // Loading state
  if (isLoading) {
    return loadingComponent || <LoadingSpinner size="lg" />;
  }

  // Error state
  if (isError) {
    if (errorComponent) {
      return <>{errorComponent}</>;
    }

    return (
      <div className="flex items-center justify-center p-6">
        <Alert variant="destructive" className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error loading data</AlertTitle>
          <AlertDescription className="space-y-3">
            <p className="text-sm">
              {error?.message || "An error occurred while fetching data"}
            </p>
            {onRetry && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onRetry}
                aria-label="Retry loading data"
              >
                Try Again
              </Button>
            )}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  // Empty state
  if (isEmpty || !data) {
    if (emptyComponent) {
      return <>{emptyComponent}</>;
    }

    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  // Success state - render children with data
  return <>{children(data)}</>;
}
