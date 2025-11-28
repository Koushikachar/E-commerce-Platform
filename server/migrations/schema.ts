import { pgTable, foreignKey, text, timestamp, serial, real, unique, boolean, integer, index, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const roles = pgEnum("roles", ['user', 'admin'])


export const passwordResetTokens = pgTable("password_reset_tokens", {
	id: text().notNull(),
	token: text().notNull(),
	expires: timestamp({ mode: 'string' }).notNull(),
	email: text().notNull(),
	userId: text(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "password_reset_tokens_userID_user_id_fk"
		}).onDelete("cascade"),
]);

export const emailToken = pgTable("email_token", {
	id: text().primaryKey().notNull(),
	token: text().notNull(),
	expires: timestamp({ mode: 'string' }).notNull(),
	email: text().notNull(),
});

export const products = pgTable("products", {
	id: serial().primaryKey().notNull(),
	description: text().notNull(),
	title: text().notNull(),
	created: timestamp({ mode: 'string' }).defaultNow(),
	price: real().notNull(),
});

export const variantImages = pgTable("variantImages", {
	id: serial().primaryKey().notNull(),
	url: text().notNull(),
	size: real().notNull(),
	name: text().notNull(),
	order: real().notNull(),
	variantId: serial().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.variantId],
			foreignColumns: [productVariants.id],
			name: "variantImages_variantID_productVariants_id_fk"
		}).onDelete("cascade"),
]);

export const variantTags = pgTable("variantTags", {
	id: serial().primaryKey().notNull(),
	tag: text().notNull(),
	variantId: serial().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.variantId],
			foreignColumns: [productVariants.id],
			name: "variantTags_variantID_productVariants_id_fk"
		}).onDelete("cascade"),
]);

export const productVariants = pgTable("productVariants", {
	id: serial().primaryKey().notNull(),
	color: text().notNull(),
	productType: text().notNull(),
	updated: timestamp({ mode: 'string' }).defaultNow(),
	productId: serial().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.productId],
			foreignColumns: [products.id],
			name: "productVariants_productID_products_id_fk"
		}).onDelete("cascade"),
]);

export const user = pgTable("user", {
	id: text().primaryKey().notNull(),
	name: text(),
	email: text().notNull(),
	emailVerified: timestamp({ mode: 'string' }),
	password: text(),
	image: text(),
	twoFactored: boolean().default(false),
	roles: roles().default('user'),
}, (table) => [
	unique("user_email_unique").on(table.email),
]);

export const account = pgTable("account", {
	userId: text().notNull(),
	type: text().notNull(),
	provider: text().notNull(),
	providerAccountId: text().notNull(),
	refreshToken: text("refresh_token"),
	accessToken: text("access_token"),
	expiresAt: integer("expires_at"),
	tokenType: text("token_type"),
	scope: text(),
	idToken: text("id_token"),
	sessionState: text("session_state"),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "account_userId_user_id_fk"
		}).onDelete("cascade"),
]);

export const review = pgTable("review", {
	id: serial().primaryKey().notNull(),
	rating: real().notNull(),
	userId: text().notNull(),
	productId: serial().notNull(),
	comment: text().notNull(),
	created: timestamp({ mode: 'string' }).defaultNow(),
}, (table) => [
	index("productIdx").using("btree", table.productId.asc().nullsLast().op("int4_ops")),
	index("userIdx").using("btree", table.userId.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "review_userID_user_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [products.id],
			name: "review_productID_products_id_fk"
		}).onDelete("cascade"),
]);

export const orderProduct = pgTable("orderProduct", {
	id: serial().primaryKey().notNull(),
	quantity: integer().notNull(),
	productVariantId: serial().notNull(),
	productId: serial().notNull(),
	orderId: serial().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.productVariantId],
			foreignColumns: [productVariants.id],
			name: "orderProduct_productVariantID_productVariants_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [products.id],
			name: "orderProduct_productID_products_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.orderId],
			foreignColumns: [orders.id],
			name: "orderProduct_orderID_orders_id_fk"
		}).onDelete("cascade"),
]);

export const orders = pgTable("orders", {
	id: serial().primaryKey().notNull(),
	userId: text().notNull(),
	total: real().notNull(),
	status: text().notNull(),
	created: timestamp({ mode: 'string' }).defaultNow(),
	receiptUrl: text(),
	paymentIntentId: text(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "orders_userID_user_id_fk"
		}).onDelete("cascade"),
]);
