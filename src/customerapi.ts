import type { Customer } from "./types";

export function getCustomers() {
  return fetch(import.meta.env.VITE_API_URL + "customers").then((response) => {
    if (!response.ok) {
      throw new Error("Error when fetching customers");
    }
    return response.json();
  });
}

export function addCustomer(customer: Customer) {
  return fetch(import.meta.env.VITE_API_URL + "customers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer)
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Error when creating customer");
    }
    return response.json();
  });
}

export function updateCustomer(customer: Customer, url: string) {
  return fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer)
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Error when updating customer");
    }
    return response.json();
  }

  );
}

export function deleteCustomer(url: string) {
  return fetch(url, { method: "DELETE" }).then((response) => {
    if (!response.ok) {
      throw new Error("Error when deleting customer");
    }
    return response.json();
  });
}