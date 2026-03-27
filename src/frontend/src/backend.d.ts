import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CompanyStats {
    yearsExperience: bigint;
    countries: bigint;
    visaSuccessRate: number;
    studentsPlaced: bigint;
}
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
    destinationCountry: string;
}
export interface Review {
    name: string;
    reviewText: string;
    timestamp: Time;
    rating: bigint;
}
export interface Testimonial {
    country: string;
    studentName: string;
    reviewText: string;
    timestamp: Time;
    rating: bigint;
    courseStudied: string;
}
export interface backendInterface {
    getAllReviews(): Promise<Array<Review>>;
    getAllSubmissions(): Promise<Array<ContactSubmission>>;
    getCompanyStats(): Promise<CompanyStats>;
    getSubmission(id: bigint): Promise<ContactSubmission>;
    getTestimonials(): Promise<Array<Testimonial>>;
    submitContactForm(submission: ContactSubmission): Promise<bigint>;
    submitReview(name: string, rating: bigint, reviewText: string): Promise<bigint>;
}
