"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { LoadingButton } from "@/components/loading-button";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { LeaseByIdOutput } from "@/server/api/routers/lease";
import { useTRPC } from "@/trpc/react";

export function DeleteLease({ leaseId }: { leaseId: LeaseByIdOutput["id"] }) {
	const api = useTRPC();
	const router = useRouter();
	const queryClient = useQueryClient();
	const { mutate: deleteLease, isPending } = useMutation(
		api.lease.deleteById.mutationOptions(),
	);

	return (
		<section className="flex w-full justify-evenly">
			<AlertDialog>
				<AlertDialogTrigger asChild>
					<LoadingButton isLoading={isPending} variant="destructive">
						Delete Lease
					</LoadingButton>
				</AlertDialogTrigger>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Are you sure?</AlertDialogTitle>
						<AlertDialogDescription>
							Deleting a lease will delete all associated odometer readings
							permanently. This action cannot be undone.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction
							onClick={() =>
								deleteLease(leaseId, {
									onSuccess: () => {
										void queryClient.invalidateQueries(api.lease.pathFilter());
										router.push("/");
									},
								})
							}
						>
							{isPending ? "Deleting..." : "Continue"}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</section>
	);
}
