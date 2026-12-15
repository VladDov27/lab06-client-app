export interface UserItem {
  id: string;
  name: string;
  email: string;
  online: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
}

export interface FeedEvent {
  id: string;
  title: string;
  timestamp: string;
}
