export enum RelationshipStatus {
  SINGLE = 'مجرد و در به در',
  IN_RELATIONSHIP = 'تو رابطه (خدا صبر بده)',
  ENGAGED = 'نامزد (درگیر وام ازدواج)',
  MARRIED = 'متاهل (دیگه کار از کار گذشته)',
  COMPLICATED = 'پیچیده (خودتم نمیدونی چه خبره)',
  DIVORCED = 'جدا شده (آزاد مثل پرنده)',
}

export enum Intention {
  URGENT_MARRIAGE = 'ازدواج فوری (اورژانسی)',
  RICH_SPOUSE = 'تور کردن کیس پولدار',
  BLOCK_RELATIVES = 'کور کردن چشم فامیل',
  TRUE_LOVE = 'پیدا کردن نیمه گمشده',
}

export interface UserData {
  name: string;
  status: RelationshipStatus;
  niyat: Intention;
}

export interface FortuneResult {
  title: string;
  prediction: string;
  advice: string;
  poem: string;
  imageUrl?: string;
}

export interface LoadingState {
  isLoading: boolean;
  message: string;
}