import { useCallback, useMemo, useState } from 'react';
import { useSharedAuth } from '../auth';
import { ContactInquiryRecord, ReviewRecord, TemplateId } from '../models';
import {
  createTemplateReview,
  getTemplateReviews,
  submitTemplateContact,
} from '../services';

export function useTemplateEngagement(templateId: TemplateId) {
  const { user } = useSharedAuth();
  const [version, setVersion] = useState(0);
  const [reviewError, setReviewError] = useState('');
  const [contactError, setContactError] = useState('');
  const [lastSubmittedContact, setLastSubmittedContact] =
    useState<ContactInquiryRecord | null>(null);

  const reviews: ReviewRecord[] = useMemo(
    () => getTemplateReviews(templateId),
    [templateId, version]
  );

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 5.0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / reviews.length).toFixed(1));
  }, [reviews]);

  const addReview = useCallback(
    (input: {
      authorName: string;
      occasionOrRole: string;
      rating: number;
      comment: string;
      dishId?: string;
    }) => {
      setReviewError('');
      const res = createTemplateReview({
        templateId,
        authorEmail: user?.email,
        ...input,
      });
      if (!res.ok || !res.data) {
        setReviewError(res.error ?? 'Không thể gửi đánh giá.');
        return null;
      }
      setVersion((v) => v + 1);
      return res.data;
    },
    [templateId, user?.email]
  );

  const sendContact = useCallback(
    (input: { name: string; emailOrPhone: string; topic: string; message: string }) => {
      setContactError('');
      const res = submitTemplateContact({
        templateId,
        ownerEmail: user?.email,
        ...input,
      });
      if (!res.ok || !res.data) {
        setContactError(res.error ?? 'Không thể gửi lời nhắn liên hệ.');
        return null;
      }
      setLastSubmittedContact(res.data);
      return res.data;
    },
    [templateId, user?.email]
  );

  return {
    reviews,
    averageRating,
    reviewError,
    addReview,
    contactError,
    lastSubmittedContact,
    resetContactSuccess: () => setLastSubmittedContact(null),
    sendContact,
  };
}
