"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { LoadingButton } from "@/components/loading-button";
import type { OdometerReadingByIdOutput } from "@/server/api/routers/odometer-reading";
import { useTRPC } from "@/trpc/react";

export function DeleteOdometerReadingButton({
	odometerReading,
}: {
	odometerReading: OdometerReadingByIdOutput;
}) {
	const api = useTRPC();
	const router = useRouter();
	const queryClient = useQueryClient();

	const { mutate: deleteOdometerReading, isPending } = useMutation(
		api.odometerReading.delete.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries(
					api.odometerReading.byLeaseId.queryFilter(odometerReading.leaseId),
				);
				router.push(`/leases/${odometerReading.leaseId}/odometer-readings`);
			},
		}),
	);

	return (
		<LoadingButton
			isLoading={isPending}
			variant="destructive"
			onClick={() => deleteOdometerReading(odometerReading.id)}
		>
			Delete
		</LoadingButton>
	);
}
