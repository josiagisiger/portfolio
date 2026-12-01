// Symbols available in public/assets/icons.svg (Tabler Icons, MIT).
export const iconNames = [
  'mail', 'brand-github', 'brand-linkedin', 'brand-git', 'school', 'briefcase', 'home', 'shield',
  'cloud-computing', 'cloud', 'photo', 'tent', 'terminal-2', 'headset', 'activity', 'code',
  'campfire', 'firetruck', 'arrow-right', 'arrow-left', 'arrow-up', 'chevron-down',
  'mountain', 'music', 'device-gamepad-2',
] as const;

export type IconName = (typeof iconNames)[number];
