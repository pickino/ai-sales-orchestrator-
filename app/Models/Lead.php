<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    use HasFactory;

    protected $fillable = [
        'company_name',
        'website_url',
        'contact_page_url',
        'email_text',
        'linkedin_text',
        'screenshot_filename',
        'brand_color',
        'status',
        'source',
        'category_list',
    ];
}
