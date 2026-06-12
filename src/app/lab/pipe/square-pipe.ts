import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'squarePipe'
})
export class SquarePipeForLab implements PipeTransform {

  transform(value: number | string): number | string {
    if (typeof value === 'number') {
      return value * value;
    }

    const num = parseInt(value as string);

    return isFinite(num) ? num * num : 'Not a number';
  }
}