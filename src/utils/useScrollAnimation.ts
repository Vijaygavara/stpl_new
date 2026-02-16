import { useInView } from 'motion/react';

export const useScrollAnimation = (options?: {
  once?: boolean;
  margin?: string;
}) => {
  return useInView({
    once: options?.once ?? true,
    margin: options?.margin ?? '-100px 0px',
  });
};
