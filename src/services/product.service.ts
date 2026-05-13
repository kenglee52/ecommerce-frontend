import { baseURL } from "../config/api";

export const fetchProduct = async () => {
	try {
		const res = await fetch(`${baseURL}/products`, {
			method: "GET",
		});
		if (res.status === 200) {
			const resData = await res.json();
			return resData;
		}
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const createProduct = async (
	productName: string,
	categoryID: number,
	unitID: number,
	stock: number,
	price: number,
	importPrice: number,
	image: string,
	description: string
) => {
	try {
		const res = await fetch(`${baseURL}/products`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				productName,
				categoryID,
				unitID,
				stock,
				price,
				importPrice,
				image,
				description,
			}),
		});

		if (res.status === 201) {
			return true;
		} else {
			return false;
		}
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const deleteProduct = async (id: number) => {
	try {
		const res = await fetch(`${baseURL}/products/${id}`, {
			method: "DELETE",
		});
		if (res.status === 200) {
			return true;
		} else {
			return false;
		}
	} catch (error) {
		console.error(error);
		throw error;
	}
};

export const updateProduct = async (
	id: number,
	productName: string,
	categoryID: number,
	unitID: number,
	stock: number,
	price: number,
	importPrice: number,
	image: string,
	description: string
) => {
	try {
		const res = await fetch(`${baseURL}/products/${id}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				productName,
				categoryID,
				unitID,
				stock,
				price,
				importPrice,
				image,
				description,
			}),
		});
		if (res.status === 200) {
			return true;
		} else {
			return false;
		}
	} catch (error) {
		console.error(error);
		throw error;
	}
};

// services/product.service.ts
export const fetchImports = async () => {
  const response = await fetch('http://localhost:8000/api/imports');
  return await response.json();
};