import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";

export default function PropertyPage() {
    const router = useRouter();
    const { id } = router.query;
    const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

    if (!property) return <p>Property not found</p>;

    return (
        // <div>
        //     <PropertyDetail property={property} />
        // </div>
        <div className="flex flex-col lg:flex-row gap-6 p-4 lg:p-8">
            {/* LEFT SIDE — PROPERTY DETAILS */}
            <div className="flex-1 min-w-0">
                <PropertyDetail property={property} />
                <div className="mt-6">
                    <ReviewSection reviews={["Good 👍"]} />
                </div>
            </div>

            {/* RIGHT SIDE — BOOKING */}
            <div className="w-full lg:w-[350px] xl:w-[400px] shrink-0">
                <BookingSection price={property.price} />
            </div>
        </div>
    );
}
