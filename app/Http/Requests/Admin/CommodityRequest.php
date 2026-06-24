<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class CommodityRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', 'in:Pangan,Hortikultura,Perkebunan'],
            'unit' => ['required', 'string', 'max:50'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'productions' => ['nullable', 'array'],
            'productions.*.year' => ['required', 'integer', 'min:2000', 'max:2100'],
            'productions.*.harvest_area' => ['required', 'numeric', 'min:0'],
            'productions.*.production' => ['required', 'numeric', 'min:0'],
            'productions.*.productivity' => ['required', 'numeric', 'min:0'],
        ];
    }
}
