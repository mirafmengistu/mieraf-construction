import { useCounter } from '../../hooks/useCounter';

export const Counter = ({ value }: { value: number }) => {
  const { count, ref } = useCounter(value);
  return <span ref={ref}>{count}</span>;
};