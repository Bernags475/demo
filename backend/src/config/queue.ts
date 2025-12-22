import Queue from 'bull';
import { config } from './env';
import { logger } from '../utils/logger';

// Queue options
const queueOptions = {
  redis: {
    host: config.redis.host,
    port: config.redis.port,
    password: config.redis.password,
  },
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
    removeOnComplete: 100,
    removeOnFail: 500,
  },
};

// Define queues
export const monitorQueue = new Queue('monitors', queueOptions);
export const notificationQueue = new Queue('notifications', queueOptions);
export const billProcessingQueue = new Queue('bill-processing', queueOptions);

// Queue event handlers
const setupQueueEventHandlers = (queue: Queue.Queue, queueName: string) => {
  queue.on('ready', () => {
    logger.info(`✅ Queue "${queueName}" is ready`);
  });

  queue.on('error', (error: Error) => {
    logger.error(`❌ Queue "${queueName}" error:`, error);
  });

  queue.on('failed', (job: Queue.Job, error: Error) => {
    logger.error(`Job ${job.id} in queue "${queueName}" failed:`, error.message);
  });

  queue.on('completed', (job: Queue.Job) => {
    logger.debug(`Job ${job.id} in queue "${queueName}" completed`);
  });

  queue.on('stalled', (job: Queue.Job) => {
    logger.warn(`Job ${job.id} in queue "${queueName}" stalled`);
  });
};

// Setup event handlers for all queues
setupQueueEventHandlers(monitorQueue, 'monitors');
setupQueueEventHandlers(notificationQueue, 'notifications');
setupQueueEventHandlers(billProcessingQueue, 'bill-processing');

// Graceful shutdown for queues
export const closeQueues = async () => {
  logger.info('Closing job queues...');
  await Promise.all([
    monitorQueue.close(),
    notificationQueue.close(),
    billProcessingQueue.close(),
  ]);
  logger.info('✅ All queues closed');
};

// Example: Add a job to monitor queue
export const addMonitorJob = async (monitorId: string, data: any) => {
  return await monitorQueue.add(
    'check',
    { monitorId, ...data },
    {
      priority: data.priority || 10,
      delay: data.delay || 0,
    }
  );
};

// Example: Add a notification job
export const addNotificationJob = async (userId: string, notification: any) => {
  return await notificationQueue.add('send', {
    userId,
    ...notification,
  });
};

// Example: Add a bill processing job
export const addBillProcessingJob = async (billId: string, fileUrl: string) => {
  return await billProcessingQueue.add('process', {
    billId,
    fileUrl,
  });
};

// Note: Workers for processing these jobs will be implemented in separate files
// Example structure:
// - src/workers/monitor.worker.ts
// - src/workers/notification.worker.ts
// - src/workers/billProcessing.worker.ts

