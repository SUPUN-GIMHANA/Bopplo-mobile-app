export type DeviceType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
export type DeviceCategory = 'phone' | 'tablet';

export interface Post {
  id: number;
  name: string;
  time: string;
  postHead: string;
  text: string;
  image: any[];
  profile: any;
}

export interface ResponsiveSizes {
  padding: Record<DeviceType, number>;
  fontSize: Record<DeviceType, number>;
  headerHeight: Record<DeviceType, number>;
  iconSize: Record<DeviceType, number>;
  spacing: Record<DeviceType, number>;
  borderRadius: Record<DeviceType, number>;
}