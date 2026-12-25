import styles from './Skeleton.module.css';

export function Skeleton({ height = 20, width = '100%', radius = 12 }: { height?: number; width?: number | string; radius?: number }) {
  return <div className={styles.sk} style={{ height, width, borderRadius: radius }} aria-hidden="true" />;
}
