
"use client";

import { useFirestore, useCollection } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, MessageSquare, User } from "lucide-react";

interface CarReviewsProps {
  carModel: string;
}

export function CarReviews({ carModel }: CarReviewsProps) {
  const db = useFirestore();

  const reviewsQuery = useMemo(() => {
    if (!db) return null;
    return query(
      collection(db, "reviews"),
      where("carModel", "==", carModel),
      orderBy("createdAt", "desc")
    );
  }, [db, carModel]);

  const { data: reviews, loading } = useCollection(reviewsQuery);

  if (loading) {
    return <div className="animate-pulse text-muted-foreground font-mono">RETRIEVING COMMUNITY LOGS...</div>;
  }

  if (reviews.length === 0) {
    return (
      <div className="p-12 text-center border border-dashed border-white/10 rounded-2xl">
        <MessageSquare className="w-10 h-10 text-muted-foreground mx-auto mb-4 opacity-20" />
        <p className="text-muted-foreground italic">No community reports found for this model yet. Be the first to contribute.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-headline font-bold uppercase flex items-center gap-3">
        <MessageSquare className="w-6 h-6 text-primary" />
        COMMUNITY INTEL
      </h3>
      <div className="grid grid-cols-1 gap-4">
        {reviews.map((review: any) => (
          <Card key={review.id} className="glass-panel border-white/5 hover:border-primary/20 transition-all">
            <CardHeader className="flex flex-row items-center gap-4 pb-4">
              <Avatar className="h-10 w-10 border border-primary/20">
                <AvatarImage src={review.userPhoto} />
                <AvatarFallback><User /></AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="font-bold">{review.userName}</div>
                <div className="text-xs text-muted-foreground font-mono">
                  {review.createdAt?.toDate ? review.createdAt.toDate().toLocaleDateString() : 'Recent'}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                  AVG: {((review.techRating + review.comfortRating + review.driveRating) / 3).toFixed(1)}/10
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2">
                <div className="text-[10px] uppercase font-bold text-muted-foreground">Tech: {review.techRating}</div>
                <div className="text-[10px] uppercase font-bold text-muted-foreground">Comfort: {review.comfortRating}</div>
                <div className="text-[10px] uppercase font-bold text-muted-foreground">Drive: {review.driveRating}</div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed italic">
                "{review.content}"
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
