import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { DeviceGrade } from '../../entities/device.entity.js';

export class CreateDeviceDto {
  @IsString()
  @IsNotEmpty()
  serialNumber: string;

  @IsString()
  @IsNotEmpty()
  brand: string;

  @IsString()
  @IsNotEmpty()
  model: string;

  @IsOptional()
  @IsEnum(DeviceGrade)
  grade?: DeviceGrade;
}

