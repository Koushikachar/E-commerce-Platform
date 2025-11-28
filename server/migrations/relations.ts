import { relations } from "drizzle-orm/relations";
import { user, passwordResetTokens, productVariants, variantImages, variantTags, products, account, review, orderProduct, orders } from "./schema";

export const passwordResetTokensRelations = relations(passwordResetTokens, ({one}) => ({
	user: one(user, {
		fields: [passwordResetTokens.userId],
		references: [user.id]
	}),
}));

export const userRelations = relations(user, ({many}) => ({
	passwordResetTokens: many(passwordResetTokens),
	accounts: many(account),
	reviews: many(review),
	orders: many(orders),
}));

export const variantImagesRelations = relations(variantImages, ({one}) => ({
	productVariant: one(productVariants, {
		fields: [variantImages.variantId],
		references: [productVariants.id]
	}),
}));

export const productVariantsRelations = relations(productVariants, ({one, many}) => ({
	variantImages: many(variantImages),
	variantTags: many(variantTags),
	product: one(products, {
		fields: [productVariants.productId],
		references: [products.id]
	}),
	orderProducts: many(orderProduct),
}));

export const variantTagsRelations = relations(variantTags, ({one}) => ({
	productVariant: one(productVariants, {
		fields: [variantTags.variantId],
		references: [productVariants.id]
	}),
}));

export const productsRelations = relations(products, ({many}) => ({
	productVariants: many(productVariants),
	reviews: many(review),
	orderProducts: many(orderProduct),
}));

export const accountRelations = relations(account, ({one}) => ({
	user: one(user, {
		fields: [account.userId],
		references: [user.id]
	}),
}));

export const reviewRelations = relations(review, ({one}) => ({
	user: one(user, {
		fields: [review.userId],
		references: [user.id]
	}),
	product: one(products, {
		fields: [review.productId],
		references: [products.id]
	}),
}));

export const orderProductRelations = relations(orderProduct, ({one}) => ({
	productVariant: one(productVariants, {
		fields: [orderProduct.productVariantId],
		references: [productVariants.id]
	}),
	product: one(products, {
		fields: [orderProduct.productId],
		references: [products.id]
	}),
	order: one(orders, {
		fields: [orderProduct.orderId],
		references: [orders.id]
	}),
}));

export const ordersRelations = relations(orders, ({one, many}) => ({
	orderProducts: many(orderProduct),
	user: one(user, {
		fields: [orders.userId],
		references: [user.id]
	}),
}));