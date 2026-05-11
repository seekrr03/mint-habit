import { 
  pgTable, 
  uuid, 
  text, 
  timestamp, 
  pgEnum, 
  jsonb, 
  date, 
  primaryKey,
  uniqueIndex
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// --- ENUMS ---
export const stageEnum = pgEnum('stage', [
  'TTC', 
  'Trimester 1', 
  'Trimester 2', 
  'Trimester 3', 
  'Postpartum'
]);

export const componentTypeEnum = pgEnum('component_type', [
  'BooleanToggle', 
  'IntegerCounter', 
  'Timer', 
  'MarkdownText', 
  'Slider'
]);

// --- TABLES ---

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  currentStage: stageEnum('current_stage').notNull(),
  dueDate: date('due_date'), // Nullable since TTC or certain postpartum might not have a strict due date
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const featuresDictionary = pgTable('features_dictionary', {
  id: uuid('id').defaultRandom().primaryKey(),
  featureName: text('feature_name').notNull(),
  category: text('category').notNull(), // e.g., 'Core Habit Tracking', 'Postpartum Recovery'
  componentType: componentTypeEnum('component_type').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const userActiveFeatures = pgTable('user_active_features', {
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  featureId: uuid('feature_id').notNull().references(() => featuresDictionary.id, { onDelete: 'cascade' }),
  activatedAt: timestamp('activated_at').defaultNow().notNull(),
}, (t) => [
  primaryKey({ columns: [t.userId, t.featureId] })
]);

export const dailyLogs = pgTable('daily_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  featureId: uuid('feature_id').notNull().references(() => featuresDictionary.id, { onDelete: 'cascade' }),
  date: date('date').notNull(), // Format: YYYY-MM-DD
  // jsonb is used here to dynamically store boolean, integer, or custom objects depending on componentType
  value: jsonb('value').notNull(), 
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (t) => [
  uniqueIndex('user_feature_date_idx').on(t.userId, t.featureId, t.date)
]);

// --- RELATIONS ---
export const usersRelations = relations(users, ({ many }) => ({
  activeFeatures: many(userActiveFeatures),
  dailyLogs: many(dailyLogs),
}));

export const featuresDictionaryRelations = relations(featuresDictionary, ({ many }) => ({
  activeUsers: many(userActiveFeatures),
  dailyLogs: many(dailyLogs),
}));

export const userActiveFeaturesRelations = relations(userActiveFeatures, ({ one }) => ({
  user: one(users, {
    fields: [userActiveFeatures.userId],
    references: [users.id],
  }),
  feature: one(featuresDictionary, {
    fields: [userActiveFeatures.featureId],
    references: [featuresDictionary.id],
  }),
}));

export const dailyLogsRelations = relations(dailyLogs, ({ one }) => ({
  user: one(users, {
    fields: [dailyLogs.userId],
    references: [users.id],
  }),
  feature: one(featuresDictionary, {
    fields: [dailyLogs.featureId],
    references: [featuresDictionary.id],
  }),
}));
