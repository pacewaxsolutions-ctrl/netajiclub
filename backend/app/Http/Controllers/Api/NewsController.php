<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\News;

class NewsController extends Controller
{
    public function index()
    {
        return News::whereNotNull('published_at')->where('published_at', '<=', now())
            ->orderByDesc('published_at')->get(['id', 'title', 'slug', 'excerpt', 'published_at']);
    }

    public function show(string $slug)
    {
        return News::where('slug', $slug)->whereNotNull('published_at')->firstOrFail();
    }
}
