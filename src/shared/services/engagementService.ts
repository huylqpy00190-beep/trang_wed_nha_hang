import { CreateContactInput, CreateReviewInput, ServiceResult } from '../api/contracts';
import { ContactInquiryRecord, ReviewRecord, TemplateId } from '../models';
import { readStorageArray, writeStorageJson } from '../utils/storage';
import { isValidEmailOrPhone } from '../utils/validators';
import { getTemplateCatalog } from './templateRegistryService';

function getReviewsKey(templateId: TemplateId): string {
  return `agy_tpl_reviews_v1_${templateId}`;
}

function getContactsKey(templateId: TemplateId): string {
  return `agy_tpl_contacts_v1_${templateId}`;
}

export function getTemplateReviews(templateId: TemplateId, dishId?: string): ReviewRecord[] {
  const stored = readStorageArray<ReviewRecord>(getReviewsKey(templateId));
  const seeds = getTemplateCatalog(templateId).seedReviews;
  const combined = [...stored, ...seeds];
  return dishId ? combined.filter((r) => r.dishId === dishId) : combined;
}

export function createTemplateReview(input: CreateReviewInput): ServiceResult<ReviewRecord> {
  if (input.authorName.trim().length < 2) {
    return { ok: false, error: 'Vui lòng nhập tên thực khách (tối thiểu 2 ký tự).' };
  }
  if (input.rating < 1 || input.rating > 5) {
    return { ok: false, error: 'Điểm đánh giá cần nằm trong khoảng 1 đến 5 sao.' };
  }
  if (input.comment.trim().length < 8) {
    return { ok: false, error: 'Chia sẻ cảm nhận cần tối thiểu 8 ký tự.' };
  }

  const record: ReviewRecord = {
    id: `REV-${Date.now().toString(36).toUpperCase()}`,
    templateId: input.templateId,
    dishId: input.dishId,
    authorName: input.authorName.trim(),
    authorEmail: input.authorEmail?.trim().toLowerCase() || undefined,
    occasionOrRole: input.occasionOrRole.trim() || 'Thực khách dùng bữa',
    rating: Math.round(input.rating),
    comment: input.comment.trim(),
    createdAt: new Date().toLocaleDateString('vi-VN'),
  };

  const existing = readStorageArray<ReviewRecord>(getReviewsKey(input.templateId));
  writeStorageJson(getReviewsKey(input.templateId), [record, ...existing]);
  return { ok: true, data: record };
}

export function submitTemplateContact(
  input: CreateContactInput
): ServiceResult<ContactInquiryRecord> {
  if (input.name.trim().length < 2) {
    return { ok: false, error: 'Vui lòng nhập họ tên người liên hệ.' };
  }
  if (!isValidEmailOrPhone(input.emailOrPhone)) {
    return {
      ok: false,
      error: 'Vui lòng nhập đúng định dạng Email hoặc Số điện thoại hợp lệ để nhà hàng phản hồi.',
    };
  }
  if (input.message.trim().length < 10) {
    return { ok: false, error: 'Nội dung lời nhắn cần tối thiểu 10 ký tự.' };
  }

  const record: ContactInquiryRecord = {
    inquiryId: `INQ-${input.templateId.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
    templateId: input.templateId,
    ownerEmail: input.ownerEmail?.trim().toLowerCase() || undefined,
    name: input.name.trim(),
    emailOrPhone: input.emailOrPhone.trim(),
    topic: input.topic.trim() || 'Tư vấn dịch vụ & Đặt tiệc',
    message: input.message.trim(),
    createdAt: new Date().toLocaleString('vi-VN'),
  };

  const existing = readStorageArray<ContactInquiryRecord>(getContactsKey(input.templateId));
  writeStorageJson(getContactsKey(input.templateId), [record, ...existing]);
  return { ok: true, data: record };
}

export function getTemplateContacts(templateId: TemplateId): ContactInquiryRecord[] {
  return readStorageArray<ContactInquiryRecord>(getContactsKey(templateId));
}
